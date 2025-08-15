import React from "react";
import { View } from "react-native";
import { ActivityIndicator, IconButton, useTheme } from "react-native-paper";

const PlaybackControls = ({
  isPlaying,
  isBuffering,
  onRewind,
  onPlayPause,
  onFastForward,
}) => {
  const { colors } = useTheme();

  return (
    <View className="flex-row justify-center items-center space-x-4 mx-4">
      <IconButton
        size={30}
        animated
        iconColor={colors.white}
        icon="rewind-10"
        onPress={onRewind}
      />
      {isBuffering ? (
        <ActivityIndicator size={40} className="px-[21px]" />
      ) : (
        <IconButton
          size={60}
          animated
          iconColor={colors.white}
          icon={isPlaying ? "pause" : "play"}
          onPress={onPlayPause}
        />
      )}
      <IconButton
        size={30}
        animated
        iconColor={colors.white}
        icon="fast-forward-10"
        onPress={onFastForward}
      />
    </View>
  );
};

export default PlaybackControls;
