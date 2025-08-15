import { useEffect, useRef, useState } from "react";
import SrtParser from "srt-parser-2";
import axios from "axios";
import {
  findSubtitle,
  cleanSubtitleText,
  toMilliSeconds,
} from "../utils/utils";

export const useSubtitle = (apiBaseUrl, item, currentTime) => {
  const [currentSubtitlesLang, setCurrentSubtitlesLang] = useState(null);
  const [subtitles, setSubtitles] = useState([]);
  const [currentSubtitle, setCurrentSubtitle] = useState("");
  const currentSubtitleRef = useRef("");

  const loadSubtitles = async srtText => {
    try {
      const parser = new SrtParser();
      const parsedSubtitles = parser.fromSrt(srtText);

      return parsedSubtitles.map(sub => ({
        ...sub,
        startMs: toMilliSeconds(sub.startTime),
        endMs: toMilliSeconds(sub.endTime),
        text: cleanSubtitleText(sub.text),
      }));
    } catch (error) {
      console.log("Failed to parse SRT:", error);
      return [];
    }
  };

  useEffect(() => {
    if (subtitles.length === 0) {
      if (currentSubtitleRef.current !== "") {
        setCurrentSubtitle("");
        currentSubtitleRef.current = "";
      }
      return;
    }

    const currentMs = currentTime * 1000;
    const subtitle = findSubtitle(subtitles, currentMs);
    const rawText = subtitle ? subtitle.text.replace(/<[^>]+>/g, "") : "";

    if (currentSubtitleRef.current !== rawText) {
      setCurrentSubtitle(rawText);
      currentSubtitleRef.current = rawText;
    }
  }, [currentTime, subtitles]);

  useEffect(() => {
    const fetchSubtitles = async () => {
      try {
        const response = await axios.get(`${apiBaseUrl}/media/subtitles`, {
          params: item.id
            ? { videoId: item.id, lang: currentSubtitlesLang }
            : {},
          headers: { Accept: "text/plain" },
        });
        const parsed = await loadSubtitles(response.data);
        setSubtitles(parsed);
      } catch (err) {
        console.log("Failed to fetch subtitles.");
      }
    };

    if (currentSubtitlesLang && item.id && apiBaseUrl) fetchSubtitles();
    else setSubtitles([]);
  }, [currentSubtitlesLang, apiBaseUrl, item.id]);

  return {
    currentSubtitle,
    currentSubtitlesLang,
    setCurrentSubtitlesLang,
  };
};
