import { useEffect, useRef, useState } from "react";
import { useEvent } from "expo";

export const usePlayback = player => {
  const [currentTime, setCurrentTime] = useState(player.currentTime);
  const [isSeeking, setIsSeeking] = useState(false);
  const isBuffering = player.bufferedPosition < player.currentTime;
  const timeoutRefs = useRef(new Set());

  const { isPlaying } = useEvent(player, "playingChange", {
    isPlaying: player.playing,
  });

  const clearAllTimeouts = () => {
    timeoutRefs.current.forEach(timeoutId => {
      clearTimeout(timeoutId);
    });
    timeoutRefs.current.clear();
  };

  const createManagedTimeout = (callback, delay) => {
    const timeoutId = setTimeout(() => {
      callback();
      timeoutRefs.current.delete(timeoutId);
    }, delay);
    timeoutRefs.current.add(timeoutId);
    return timeoutId;
  };

  useEffect(() => {
    let animationFrameId;

    const updateTime = () => {
      if (player && !isSeeking) {
        setCurrentTime(player.currentTime);
        animationFrameId = requestAnimationFrame(updateTime);
      }
    };

    if (isPlaying) {
      animationFrameId = requestAnimationFrame(updateTime);
    }

    return () => cancelAnimationFrame(animationFrameId);
  }, [isPlaying, player, isSeeking]);

  useEffect(() => {
    return () => clearAllTimeouts();
  }, []);

  const handleRewind = (startInteraction, endInteraction) => {
    clearAllTimeouts();
    startInteraction();
    player.seekBy(-10);
    createManagedTimeout(() => {
      endInteraction();
    }, 500);
  };

  const handlePlayPause = (startInteraction, endInteraction) => {
    clearAllTimeouts();
    startInteraction();
    isPlaying ? player.pause() : player.play();
    createManagedTimeout(() => {
      endInteraction();
    }, 500);
  };

  const handleFastForward = (startInteraction, endInteraction) => {
    clearAllTimeouts();
    startInteraction();
    player.seekBy(10);
    createManagedTimeout(() => {
      endInteraction();
    }, 500);
  };

  const handlePlaybackRate = (startInteraction, endInteraction) => {
    clearAllTimeouts();
    startInteraction();
    const newRate =
      player.playbackRate === 1 ? 1.5 : player.playbackRate === 1.5 ? 2 : 1;
    player.playbackRate = newRate;
    createManagedTimeout(() => {
      endInteraction();
    }, 500);
    return newRate;
  };

  const handleSlidingStart = startInteraction => {
    clearAllTimeouts();
    startInteraction();
    setIsSeeking(true);
  };

  const handleSlidingComplete = (value, endInteraction) => {
    player.currentTime = value;
    setCurrentTime(value);
    setIsSeeking(false);
    endInteraction();
  };

  return {
    currentTime,
    isPlaying,
    isBuffering,
    isSeeking,
    handleRewind,
    handlePlayPause,
    handleFastForward,
    handlePlaybackRate,
    handleSlidingStart,
    handleSlidingComplete,
  };
};
