import React from "react";
import { View } from "react-native";
import { Icon, Text, TouchableRipple, useTheme } from "react-native-paper";
import { formatSize } from "../utils/utils";

const MediaListCard = ({ item, onPress }) => {
  const { colors } = useTheme();

  return (
    <TouchableRipple rippleColor={colors.backgroundSecondary} onPress={onPress}>
      <View className="px-6 py-4 flex-row items-center">
        <View
          className={`rounded-full p-2 ${
            item.isDirectory ? "bg-background-2" : "bg-tertiary"
          }`}>
          <Icon
            source={item.isDirectory ? "folder" : "movie"}
            color={item.isDirectory ? colors.textPrimary : colors.primary}
            size={24}
          />
        </View>
        <View className="flex-1 h-full ml-4">
          <Text className="text-text-1">{item.name}</Text>
          <View className="flex-row items-center mt-1">
            <Text className="text-text-2 text-xs">
              {item.isDirectory
                ? `${item.filesCount} items`
                : formatSize(item.size)}
            </Text>
            {item.subtitleLanguages != null &&
              item.subtitleLanguages.length > 0 && (
                <View className="ml-2 rounded bg-primary px-1">
                  <Text className="text-[10px] text-text-1 font-bold tracking-wider">
                    SRT
                  </Text>
                </View>
              )}
          </View>
        </View>
      </View>
    </TouchableRipple>
  );
};

export default React.memo(MediaListCard);
