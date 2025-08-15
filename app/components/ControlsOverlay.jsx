import React from "react";
import { Animated, View } from "react-native";
import { IconButton, Text, useTheme } from "react-native-paper";
import PlaybackControls from "./PlaybackControls";
import MediaProgress from "./MediaProgress";
import SubtitleMenu from "./SubtitleMenu";
import PlaybackRateControl from "./PlaybackRateControl";
import { removeFileExtension } from "../utils/utils";

const ControlsOverlay = ({
  visible,
  animationValue,
  itemName,
  onBackPress,
  isPlaying,
  isBuffering,
  onRewind,
  onPlayPause,
  onFastForward,
  onPlaybackRateChange,
  currentPlaybackRate,
  duration,
  currentTime,
  bufferedPosition,
  remainingTime,
  onSlidingStart,
  onSlidingComplete,
  showSubtitlesMenu,
  onSubtitleMenuDismiss,
  onSubtitleMenuShow,
  onSubtitleLanguageSelect,
  subtitleLanguages,
  hasSubtitleTrack,
}) => {
  const { colors } = useTheme();

  if (!visible && !showSubtitlesMenu) return null;

  return (
    <Animated.View
      className="absolute inset-0 bg-black/60 flex justify-between w-full h-full"
      style={{ opacity: animationValue }}>
      <View className="flex-row justify-between items-center mx-4 space-x-4">
        <IconButton
          size={25}
          animated
          iconColor={colors.white}
          icon="arrow-left"
          onPress={onBackPress}
        />
        <Text className="text-text-1 font-semibold text-base">
          {removeFileExtension(itemName)}
        </Text>
        <View className="w-10" />
      </View>

      <PlaybackControls
        isPlaying={isPlaying}
        isBuffering={isBuffering}
        onRewind={onRewind}
        onPlayPause={onPlayPause}
        onFastForward={onFastForward}
      />

      <View className="flex-row justify-between items-center py-5 mx-4 h-20">
        <MediaProgress
          duration={duration}
          currentTime={currentTime}
          bufferedPosition={bufferedPosition}
          remainingTime={remainingTime}
          onSlidingStart={onSlidingStart}
          onSlidingComplete={onSlidingComplete}
        />
        <PlaybackRateControl
          onPlaybackRateChange={onPlaybackRateChange}
          currentPlaybackRate={currentPlaybackRate}
        />
        <SubtitleMenu
          visible={showSubtitlesMenu}
          onDismiss={onSubtitleMenuDismiss}
          onShowMenu={onSubtitleMenuShow}
          onSelectLanguage={onSubtitleLanguageSelect}
          subtitleLanguages={subtitleLanguages}
          hasSubtitleTrack={hasSubtitleTrack}
        />
      </View>
    </Animated.View>
  );
};

export default ControlsOverlay;
