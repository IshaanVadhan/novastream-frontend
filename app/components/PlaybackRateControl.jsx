import React, { useState } from "react";
import { View } from "react-native";
import { Button, useTheme } from "react-native-paper";

const PlaybackRateControl = ({ currentPlaybackRate, onPlaybackRateChange }) => {
  const { colors } = useTheme();
  const [currentRate, setCurrentRate] = useState(currentPlaybackRate);

  return (
    <View>
      <Button
        size={24}
        className="w-12"
        textColor={colors.white}
        animated
        onPress={() => {
          setCurrentRate(onPlaybackRateChange());
        }}
        compact>
        {currentRate}x
      </Button>
    </View>
  );
};

export default PlaybackRateControl;
