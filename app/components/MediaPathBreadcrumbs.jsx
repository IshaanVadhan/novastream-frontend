import React, { useCallback } from "react";
import { Pressable, ScrollView, View } from "react-native";
import { Text } from "react-native-paper";
import { useDispatch, useSelector } from "react-redux";
import { setCurrentFolder } from "../redux/appStateSlice";

const MediaPathBreadcrumbs = () => {
  const { currentFolder } = useSelector(state => state.appState);
  const dispatch = useDispatch();

  const handleBreadcrumbPress = useCallback(
    index => {
      const newFolder = currentFolder.slice(0, index + 1);
      dispatch(setCurrentFolder(newFolder));
    },
    [dispatch, currentFolder],
  );

  return (
    <View className="px-6 py-4 border-b border-background-3 bg-background-1 z-10">
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View className="flex-row items-center">
          <Pressable onPress={() => dispatch(setCurrentFolder([]))}>
            <Text className="text-text-1">Home</Text>
          </Pressable>
          {currentFolder.map((crumb, index) => (
            <View key={crumb.id} className="flex-row items-center">
              <Text className="mx-1 text-text-2">&gt;</Text>
              <Pressable onPress={() => handleBreadcrumbPress(index)}>
                <Text className="text-text-1">{crumb.name}</Text>
              </Pressable>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

export default MediaPathBreadcrumbs;
