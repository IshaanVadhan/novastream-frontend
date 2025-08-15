import React from "react";
import { View } from "react-native";
import { Text, useTheme } from "react-native-paper";

const SubtitleOverlay = ({ subtitle }) => {
  const { colors } = useTheme();

  if (!subtitle) return null;

  return (
    <View className="absolute bottom-10 left-0 right-0 flex items-center">
      <Text
        numberOfLines={0}
        className="text-center text-white font-bold text-lg leading-5 text-wrap"
        style={{
          minWidth: "80%",
          textShadowColor: colors.black,
          textShadowOffset: { width: 1, height: 1 },
          textShadowRadius: 10,
        }}>
        {subtitle}
      </Text>
    </View>
  );
};

export default SubtitleOverlay;
