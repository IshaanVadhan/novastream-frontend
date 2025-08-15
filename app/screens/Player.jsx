import {
  useFocusEffect,
  useIsFocused,
  useNavigation,
  useRoute,
} from "@react-navigation/native";
import { useVideoPlayer, VideoView } from "expo-video";
import React, { useCallback } from "react";
import { View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { useSelector } from "react-redux";
import * as ScreenOrientation from "expo-screen-orientation";
import * as NavigationBar from "expo-navigation-bar";
import * as Brightness from "expo-brightness";

import { useSubtitle } from "../hooks/useSubtitle";
import { useBrightnessVolume } from "../hooks/useBrightnessVolume";
import { useControls } from "../hooks/useControls";
import { usePlayback } from "../hooks/usePlayback";

import BrightnessControl from "../components/BrightnessControl";
import VolumeControl from "../components/VolumeControl";
import SubtitleOverlay from "../components/SubtitleOverlay";
import ControlsOverlay from "../components/ControlsOverlay";

const Player = () => {
  const route = useRoute();
  const { item } = route.params;
  const navigation = useNavigation();
  const { apiBaseUrl } = useSelector(state => state.appState);
  const isFocused = useIsFocused();

  const streamUri = isFocused
    ? `${apiBaseUrl}/media/stream?videoId=${item.id}`
    : null;

  const player = useVideoPlayer(streamUri, player => {
    player.play();
    player.playbackRate = 1;
    player.preservesPitch = true;
  });

  const {
    brightness,
    volume,
    isBrightnessAdjusting,
    isVolumeAdjusting,
    gestureInProgress,
    panResponder,
    handleBrightnessChange,
    handleVolumeChange,
  } = useBrightnessVolume(player);

  const {
    controlsVisible,
    showSubtitlesMenu,
    controlsOverlayAnimation,
    startInteraction,
    endInteraction,
    handleVideoPress,
    handleSubtitleMenuDismiss,
    handleSubtitleMenuShow,
  } = useControls();

  const {
    currentTime,
    isPlaying,
    isBuffering,
    handleRewind,
    handlePlayPause,
    handleFastForward,
    handlePlaybackRate,
    handleSlidingStart,
    handleSlidingComplete,
  } = usePlayback(player);

  const { currentSubtitle, currentSubtitlesLang, setCurrentSubtitlesLang } =
    useSubtitle(apiBaseUrl, item, currentTime);

  useFocusEffect(
    useCallback(() => {
      ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE);
      NavigationBar.setVisibilityAsync("hidden");
      StatusBar.hidden = true;
      StatusBar.hideTransitionAnimation = "fade";

      return () => {
        ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT);
        NavigationBar.setVisibilityAsync("visible");
        StatusBar.hidden = false;
        Brightness.restoreSystemBrightnessAsync();
      };
    }, []),
  );

  const backActionHandler = () => {
    player.pause();
    navigation.goBack();
    return true;
  };

  const handleSubtitleLanguageSelect = langCode => {
    setCurrentSubtitlesLang(langCode);
    handleSubtitleMenuDismiss();
  };

  const onRewind = () => handleRewind(startInteraction, endInteraction);
  const onPlayPause = () => handlePlayPause(startInteraction, endInteraction);
  const onFastForward = () =>
    handleFastForward(startInteraction, endInteraction);
  const onPlaybackRateChange = () =>
    handlePlaybackRate(startInteraction, endInteraction);
  const onSlidingStart = () => handleSlidingStart(startInteraction);
  const onSlidingComplete = value =>
    handleSlidingComplete(value, endInteraction);

  return (
    <View className="flex-1 w-full bg-background-1">
      <StatusBar hidden={true} />

      <View className="w-full relative" {...panResponder.panHandlers}>
        <BrightnessControl
          visible={isBrightnessAdjusting || controlsVisible}
          brightness={brightness}
          onBrightnessChange={handleBrightnessChange}
        />

        <VolumeControl
          visible={isVolumeAdjusting || controlsVisible}
          volume={volume}
          onVolumeChange={handleVolumeChange}
        />

        <VideoView
          className="h-full w-full bg-black"
          player={player}
          contentFit="contain"
          allowsFullscreen={false}
          nativeControls={false}
          onPlayback
          allowsPictureInPicture
          startsPictureInPictureAutomatically
        />

        <View
          className="absolute inset-0 w-full h-full"
          onTouchEnd={() => handleVideoPress(gestureInProgress.current)}>
          <SubtitleOverlay subtitle={currentSubtitle} />
        </View>

        {(controlsVisible || showSubtitlesMenu) && (
          <View
            className="absolute inset-0 w-full h-full"
            onTouchEnd={() => handleVideoPress(gestureInProgress.current)}>
            <ControlsOverlay
              visible={controlsVisible}
              animationValue={controlsOverlayAnimation}
              itemName={item.name}
              onBackPress={backActionHandler}
              isPlaying={isPlaying}
              isBuffering={isBuffering}
              onRewind={onRewind}
              onPlayPause={onPlayPause}
              onFastForward={onFastForward}
              onPlaybackRateChange={onPlaybackRateChange}
              currentPlaybackRate={player.playbackRate}
              duration={player.duration}
              currentTime={currentTime}
              bufferedPosition={player.bufferedPosition}
              remainingTime={player.duration - currentTime}
              onSlidingStart={onSlidingStart}
              onSlidingComplete={onSlidingComplete}
              showSubtitlesMenu={showSubtitlesMenu}
              onSubtitleMenuDismiss={handleSubtitleMenuDismiss}
              onSubtitleMenuShow={handleSubtitleMenuShow}
              onSubtitleLanguageSelect={handleSubtitleLanguageSelect}
              subtitleLanguages={item.subtitleLanguages}
              hasSubtitleTrack={!!currentSubtitlesLang}
            />
          </View>
        )}
      </View>
    </View>
  );
};

export default Player;
