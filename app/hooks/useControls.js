import { useEffect, useRef, useState } from "react";
import { Animated } from "react-native";

export const useControls = () => {
  const [controlsVisible, setControlsVisible] = useState(false);
  const [showSubtitlesMenu, setShowSubtitlesMenu] = useState(false);
  const controlsOverlayAnimation = useRef(new Animated.Value(0)).current;
  const controlsTimeoutRef = useRef(null);
  const isInteractingRef = useRef(false);

  const resetControlsTimeout = () => {
    if (controlsTimeoutRef.current) {
      clearTimeout(controlsTimeoutRef.current);
    }
    controlsTimeoutRef.current = setTimeout(() => {
      if (!isInteractingRef.current) {
        hideControls();
      }
    }, 3000);
  };

  const showControls = () => {
    setControlsVisible(true);
    Animated.timing(controlsOverlayAnimation, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();

    resetControlsTimeout();
  };

  const hideControls = () => {
    Animated.timing(controlsOverlayAnimation, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start(() => setControlsVisible(false));
  };

  const startInteraction = () => {
    isInteractingRef.current = true;
    showControls();
  };

  const endInteraction = () => {
    isInteractingRef.current = false;
    resetControlsTimeout();
  };

  const handleVideoPress = gestureInProgress => {
    if (gestureInProgress || isInteractingRef.current) return;
    controlsVisible ? hideControls() : showControls();
  };

  const handleSubtitleMenuDismiss = () => {
    setShowSubtitlesMenu(false);
    endInteraction();
  };

  const handleSubtitleMenuShow = () => {
    startInteraction();
    setShowSubtitlesMenu(true);
  };

  useEffect(() => {
    return () => {
      if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    };
  }, []);

  return {
    controlsVisible,
    showSubtitlesMenu,
    controlsOverlayAnimation,
    showControls,
    hideControls,
    startInteraction,
    endInteraction,
    handleVideoPress,
    handleSubtitleMenuDismiss,
    handleSubtitleMenuShow,
    setShowSubtitlesMenu,
  };
};
