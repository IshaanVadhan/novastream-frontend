import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { setCurrentFolder } from "../redux/appStateSlice";

export default function useMediaList(id = null, isRefresh = false) {
  const [mediaList, setMediaList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const { apiBaseUrl } = useSelector(state => state.appState);
  const dispatch = useDispatch();

  const fetchMediaList = useCallback(async () => {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    setError(null);
    axios
      .get(`${apiBaseUrl}/media/list`, {
        params: id ? { id } : {},
      })
      .then(response => setMediaList(response.data.data || []))
      .catch(err => {
        setError("Server not found on local network.");
        dispatch(setCurrentFolder([]));
      })
      .finally(() => {
        setLoading(false);
        setRefreshing(false);
      });
  }, [id, isRefresh, apiBaseUrl, dispatch]);

  useEffect(() => {
    fetchMediaList();
  }, [fetchMediaList]);

  return {
    mediaList,
    loading,
    refreshing,
    error,
    refetch: fetchMediaList,
  };
}
