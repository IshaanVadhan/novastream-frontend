import { useEffect, useRef, useState } from "react";
import { Animated, Dimensions, PanResponder } from "react-native";
import * as Brightness from "expo-brightness";

const screenWidth = Dimensions.get("window").width;

export const useBrightnessVolume = player => {
  const [brightness, setBrightness] = useState(0.5);
  const [volume, setVolume] = useState(0.5);
  const [isBrightnessAdjusting, setIsBrightnessAdjusting] = useState(false);
  const [isVolumeAdjusting, setIsVolumeAdjusting] = useState(false);

  const brightnessOverlayAnimation = useRef(new Animated.Value(0.5)).current;
  const volumeOverlayAnimation = useRef(new Animated.Value(0.5)).current;
  const hideBrightnessSlider = useRef(null);
  const hideVolumeSlider = useRef(null);
  const lastGestureY = useRef(null);
  const gestureInProgress = useRef(false);

  const restartBrightnessHideTimer = () => {
    if (hideBrightnessSlider.current)
      clearTimeout(hideBrightnessSlider.current);
    hideBrightnessSlider.current = setTimeout(() => {
      setIsBrightnessAdjusting(false);
    }, 300);
  };

  const restartVolumeHideTimer = () => {
    if (hideVolumeSlider.current) clearTimeout(hideVolumeSlider.current);
    hideVolumeSlider.current = setTimeout(() => {
      setIsVolumeAdjusting(false);
    }, 300);
  };

  const onPanResponderMove = async (_, gestureState) => {
    gestureInProgress.current = true;
    const x = gestureState.moveX;
    const y = gestureState.moveY;

    if (x < screenWidth / 2) {
      if (lastGestureY.current !== null) {
        const deltaY = lastGestureY.current - y;
        const step = deltaY * 0.005;
        let newBrightness = brightness + step;
        newBrightness = Math.max(0, Math.min(1, newBrightness));

        if (Math.abs(newBrightness - brightness) >= 0.01) {
          setIsBrightnessAdjusting(true);
          setBrightness(newBrightness);

          Animated.timing(brightnessOverlayAnimation, {
            toValue: newBrightness,
            duration: 300,
            useNativeDriver: false,
          }).start();

          await Brightness.setBrightnessAsync(newBrightness);
          restartBrightnessHideTimer();
        }
      }
    } else {
      if (lastGestureY.current !== null) {
        const deltaY = lastGestureY.current - y;
        const step = deltaY * 0.005;
        let newVolume = volume + step;
        newVolume = Math.max(0, Math.min(1, newVolume));

        if (Math.abs(newVolume - volume) >= 0.01) {
          setIsVolumeAdjusting(true);
          setVolume(newVolume);
          player.volume = newVolume;

          Animated.timing(volumeOverlayAnimation, {
            toValue: newVolume,
            duration: 300,
            useNativeDriver: false,
          }).start();

          restartVolumeHideTimer();
        }
      }
    }
    lastGestureY.current = y;
  };

  const onPanResponderRelease = () => {
    lastGestureY.current = null;
    gestureInProgress.current = true;
    setTimeout(() => {
      gestureInProgress.current = false;
    }, 100);
    restartBrightnessHideTimer();
    restartVolumeHideTimer();
  };

  const panResponder = PanResponder.create({
    onMoveShouldSetPanResponder: () => true,
    onPanResponderMove,
    onPanResponderRelease,
  });

  const handleBrightnessChange = async value => {
    await Brightness.setBrightnessAsync(value);
    setBrightness(value);
  };

  const handleVolumeChange = async value => {
    setIsVolumeAdjusting(true);
    setVolume(value);
    player.volume = value;

    Animated.timing(volumeOverlayAnimation, {
      toValue: value,
      duration: 300,
      useNativeDriver: false,
    }).start();

    restartVolumeHideTimer();
  };

  useEffect(() => {
    Brightness.getBrightnessAsync().then(level => {
      const newLevel = Math.max(0, Math.min(1, level));
      setBrightness(newLevel);
      brightnessOverlayAnimation.setValue(newLevel);
    });
  }, [brightnessOverlayAnimation]);

  return {
    brightness,
    volume,
    isBrightnessAdjusting,
    isVolumeAdjusting,
    gestureInProgress,
    panResponder,
    handleBrightnessChange,
    handleVolumeChange,
  };
};
