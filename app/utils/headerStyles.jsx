import React from "react";
import { Image, View } from "react-native";
import { IconButton, Text } from "react-native-paper";
import logo from "../../assets/splash-icon.png";

export const homeHeaderStyles = ({
  title,
  colors,
  connectionLoading,
  connected,
  handleConnectionDetails,
}) => {
  return {
    headerStyle: {
      backgroundColor: colors.primary,
    },
    headerLeft: () => <View></View>,
    headerTitle: () => (
      <View className="flex-row items-center">
        <Image
          className="w-8 h-8 bg-background-1 rounded mr-2"
          source={logo}
          alt="NovaStream"
        />
        <Text className="text-text-1 text-xl font-bold">{title}</Text>
      </View>
    ),
    headerRight: () => (
      <View className="flex-row items-center -mr-2">
        <IconButton
          icon="cast"
          iconColor={colors.textPrimary}
          rippleColor={colors.tertiary}
          size={24}
          onPress={handleConnectionDetails}
        />
        <View
          pointerEvents="none"
          className={`w-3 h-3 rounded-full border-2 border-text-1 absolute right-2.5 bottom-7 ${
            connectionLoading
              ? "bg-amber-500"
              : connected
              ? "bg-green-500"
              : "bg-red-500"
          }`}
        />
      </View>
    ),
  };
};
