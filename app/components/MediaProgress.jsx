import React from "react";
import { View } from "react-native";
import { Text, useTheme } from "react-native-paper";
import Slider from "@react-native-community/slider";
import { formatTime } from "../utils/utils";

const MediaProgress = ({
  duration,
  currentTime,
  bufferedPosition,
  onSlidingStart,
  onSlidingComplete,
  remainingTime,
}) => {
  const { colors } = useTheme();

  return (
    <View className="flex-1 flex-row space-x-2 mr-3">
      <Slider
        style={{ flex: 1 }}
        minimumValue={0}
        maximumValue={duration}
        value={currentTime}
        minimumTrackTintColor={colors.primary}
        maximumTrackTintColor={colors.white}
        thumbTintColor={colors.primary}
        bufferedValue={bufferedPosition}
        onSlidingStart={onSlidingStart}
        onSlidingComplete={onSlidingComplete}
      />
      <Text className="text-white">{formatTime(remainingTime)}</Text>
    </View>
  );
};

export default MediaProgress;
