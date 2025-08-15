import { useState, useEffect, useRef, useCallback } from "react";
import * as Network from "expo-network";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { API_PORT, CACHE_KEY, ping, scanSubnet } from "../utils/utils";

export function useAutoConnect() {
  const [discoveredUrl, setDiscoveredUrl] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(true);
  const foundRef = useRef(false);

  const tryConnect = useCallback(async () => {
    setLoading(true);
    setError(null);
    foundRef.current = false;

    try {
      const cachedIP = await AsyncStorage.getItem(CACHE_KEY);
      if (cachedIP && (await ping(cachedIP))) {
        foundRef.current = true;
        setDiscoveredUrl(`http://${cachedIP}:${API_PORT}`);
        setLoading(false);
        return;
      } else if (cachedIP) {
        await AsyncStorage.removeItem(CACHE_KEY);
      }

      const localIP = await Network.getIpAddressAsync();
      if (!localIP) {
        throw new Error("Unable to retrieve current IP address.");
      }
      const subnet = localIP.split(".").slice(0, 3).join(".");
      const allIPs = Array.from(
        { length: 254 },
        (_, i) => `${subnet}.${i + 1}`,
      );

      await scanSubnet(
        allIPs,
        async ip => {
          if (!foundRef.current) {
            foundRef.current = true;
            await AsyncStorage.setItem(CACHE_KEY, ip);
            setDiscoveredUrl(`http://${ip}:${API_PORT}`);
            setLoading(false);
          }
        },
        foundRef,
      );

      if (!foundRef.current) {
        setError("Server not found on local network.");
        setLoading(false);
      }
    } catch (error) {
      setError(error.message || "An unexpected error occurred.");
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    tryConnect();
  }, [tryConnect]);

  return { discoveredUrl, loading, error, refresh: tryConnect };
}
