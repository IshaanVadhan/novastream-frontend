import React from "react";
import { View } from "react-native";
import { Icon, useTheme } from "react-native-paper";
import Slider from "@react-native-community/slider";

const BrightnessControl = ({ visible, brightness, onBrightnessChange }) => {
  const { colors } = useTheme();

  if (!visible) return null;

  return (
    <View className="absolute top-1/2 left-0 justify-center items-center z-10 -rotate-90 w-36 flex-row">
      <View className="rotate-90">
        <Icon
          source="white-balance-sunny"
          color={colors.textPrimary}
          size={20}
        />
      </View>
      <Slider
        style={{ flex: 1 }}
        minimumValue={0}
        maximumValue={1}
        value={brightness}
        minimumTrackTintColor={colors.primary}
        maximumTrackTintColor={colors.white}
        thumbTintColor={colors.primary}
        onSlidingComplete={onBrightnessChange}
      />
    </View>
  );
};

export default BrightnessControl;
