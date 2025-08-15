import React, { useCallback, useEffect, useRef } from "react";
import {
  BackHandler,
  FlatList,
  Image,
  RefreshControl,
  ScrollView,
  View,
} from "react-native";
import { ActivityIndicator, Divider, Text, useTheme } from "react-native-paper";
import MediaListCard from "../components/MediaListCard";
import { StatusBar } from "expo-status-bar";
import useMediaList from "../hooks/useMedia";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import MediaPathBreadcrumbs from "../components/MediaPathBreadcrumbs";
import { useDispatch, useSelector } from "react-redux";
import { setApiBaseUrl, setCurrentFolder } from "../redux/appStateSlice";
import { homeHeaderStyles } from "../utils/headerStyles";
import { useAutoConnect } from "../hooks/useAutoConnect";
import notFound from "../../assets/not-found.png";
import disconnected from "../../assets/disconnected.png";

const HomeLoadingState = () => (
  <View className="flex-1 items-center justify-center bg-background-1">
    <ActivityIndicator size={40} />
  </View>
);

const HomeErrorState = ({ message, onRefresh, refreshing, colors }) => (
  <ScrollView
    className="flex-1 bg-background-1"
    contentContainerStyle={{
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
    }}
    refreshControl={
      <RefreshControl
        colors={[colors.primary]}
        refreshing={refreshing}
        onRefresh={onRefresh}
        progressBackgroundColor={colors.tertiary}
      />
    }>
    <Image className="w-60 h-60" source={disconnected} alt="Disconnected" />
    <Text className="text-text-2 font-bold">Server Disconnected</Text>
    <Text className="text-text-3 text-sm">{message}</Text>
  </ScrollView>
);

const HomeEmptyState = ({ onRefresh, refreshing, colors }) => (
  <ScrollView
    className="flex-1"
    contentContainerStyle={{
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      marginTop: -48,
    }}
    refreshControl={
      <RefreshControl
        colors={[colors.primary]}
        refreshing={refreshing}
        onRefresh={onRefresh}
        progressBackgroundColor={colors.tertiary}
      />
    }>
    <Image className="w-60 h-60" source={notFound} alt="Not Found" />
    <Text className="text-text-2 font-bold">Empty Folder</Text>
    <Text className="text-text-3 text-sm">No media found in this folder.</Text>
  </ScrollView>
);

const Home = () => {
  const { colors } = useTheme();
  const navigation = useNavigation();
  const { apiBaseUrl, currentFolder } = useSelector(state => state.appState);
  const {
    discoveredUrl,
    refresh: refreshConnection,
    loading: connectionLoading,
    error: connectionError,
  } = useAutoConnect();
  const dispatch = useDispatch();
  const currentId =
    currentFolder.length > 0
      ? currentFolder[currentFolder.length - 1].id
      : null;
  const {
    mediaList,
    refetch,
    refreshing: listRefreshing,
    loading: listLoading,
    error: listError,
  } = useMediaList(currentId);
  const listRef = useRef(null);
  const connected = !!(discoveredUrl && apiBaseUrl && !connectionError);

  useEffect(() => {
    if (discoveredUrl) {
      dispatch(setApiBaseUrl(discoveredUrl));
    }
  }, [discoveredUrl, dispatch]);

  useEffect(() => {
    navigation.setOptions(
      homeHeaderStyles({
        title: "NovaStream",
        colors,
        connectionLoading,
        connected,
        handleConnectionDetails: () => {
          refreshConnection();
          refetch(currentId, false);
        },
      }),
    );
  }, [
    navigation,
    colors,
    currentId,
    refetch,
    refreshConnection,
    connectionLoading,
    connected,
  ]);

  useEffect(() => {
    refetch(currentId, false);
  }, [apiBaseUrl, currentId, refetch]);

  const handleItemPress = useCallback(
    item => {
      if (item.isDirectory) {
        const newFolder = [...currentFolder, { id: item.id, name: item.name }];
        dispatch(setCurrentFolder(newFolder));
      } else {
        navigation.navigate("Player", { item: item });
      }
    },
    [navigation, dispatch, currentFolder],
  );

  const renderMediaListCard = useCallback(
    ({ item }) => (
      <MediaListCard item={item} onPress={() => handleItemPress(item)} />
    ),
    [handleItemPress],
  );

  const handleRefresh = useCallback(() => {
    refreshConnection();
    refetch(currentId, true);
  }, [refreshConnection, refetch, currentId]);

  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        if (currentFolder.length > 0) {
          const newFolder = currentFolder.slice(0, -1);
          dispatch(setCurrentFolder(newFolder));
          return true;
        }
        return false;
      };

      BackHandler.addEventListener("hardwareBackPress", onBackPress);
      return () => {
        BackHandler.removeEventListener("hardwareBackPress", onBackPress);
      };
    }, [currentFolder, dispatch]),
  );

  useEffect(() => {
    if (listRef.current && mediaList.length > 0) {
      listRef.current.scrollToOffset({ offset: 0, animated: true });
    }
  }, [mediaList]);

  return (
    <>
      <StatusBar
        hidden={false}
        translucent={false}
        backgroundColor={colors.primary}
      />
      {connectionLoading ? (
        <HomeLoadingState />
      ) : connectionError ? (
        <HomeErrorState
          message={connectionError}
          onRefresh={handleRefresh}
          refreshing={connectionLoading}
          colors={colors}
        />
      ) : listError ? (
        <HomeErrorState
          message={listError}
          onRefresh={handleRefresh}
          refreshing={listRefreshing || listLoading}
          colors={colors}
        />
      ) : (
        <View className="flex-1 bg-background-1">
          <MediaPathBreadcrumbs />
          {listLoading ? (
            <HomeLoadingState />
          ) : mediaList.length === 0 && !listRefreshing && !listLoading ? (
            <HomeEmptyState
              onRefresh={handleRefresh}
              refreshing={listRefreshing}
              colors={colors}
            />
          ) : (
            <FlatList
              ref={listRef}
              refreshing={listRefreshing || listLoading}
              nestedScrollEnabled
              keyExtractor={item => item.id}
              keyboardShouldPersistTaps="always"
              className="flex-1 w-full"
              data={mediaList}
              ItemSeparatorComponent={() => (
                <Divider className="bg-background-2" />
              )}
              refreshControl={
                <RefreshControl
                  colors={[colors.primary]}
                  refreshing={listRefreshing}
                  onRefresh={() => refetch(currentId, true)}
                  progressBackgroundColor={colors.tertiary}
                />
              }
              renderItem={renderMediaListCard}
              initialNumToRender={10}
              maxToRenderPerBatch={10}
              windowSize={5}
              removeClippedSubviews={true}
            />
          )}
        </View>
      )}
    </>
  );
};

export default Home;
