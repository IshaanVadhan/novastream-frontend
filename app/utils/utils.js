import axios from "axios";

export const API_PING_PATH = "/media/ping";
export const CACHE_KEY = "API_IP_ADDRESS";
export const API_PORT = 8080;
export const API_TIMEOUT = 400;
export const MAX_PARALLEL = 50;

export const formatSize = (bytes, decimals = 1) => {
  if (bytes === 0) return "0 B";
  if (bytes === null || bytes === undefined) return "";
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ["B", "KB", "MB", "GB", "TB"];

  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`;
};

export const formatTime = seconds => {
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);

  if (hrs > 0) {
    return `${hrs}:${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  } else {
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  }
};

export const toMilliSeconds = timeStr => {
  const [h, m, s] = timeStr.replace(",", ".").split(":");
  const [sec, ms] = s.split(".");
  return (
    parseInt(h, 10) * 3600000 +
    parseInt(m, 10) * 60000 +
    parseInt(sec, 10) * 1000 +
    parseInt(ms || "0", 10)
  );
};

export const findSubtitle = (subtitles, currentMs) => {
  let low = 0;
  let high = subtitles.length - 1;

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    const s = subtitles[mid];

    if (currentMs >= s.startMs && currentMs <= s.endMs) {
      return s;
    } else if (currentMs < s.startMs) {
      high = mid - 1;
    } else {
      low = mid + 1;
    }
  }
  return null;
};

export async function ping(ip) {
  try {
    const source = axios.CancelToken.source();
    const timeout = setTimeout(() => source.cancel(), API_TIMEOUT);

    const res = await axios.get(`http://${ip}:${API_PORT}${API_PING_PATH}`, {
      timeout: API_TIMEOUT,
      cancelToken: source.token,
    });

    clearTimeout(timeout);
    return res.data.status === "OK" && res.data.message === "pong";
  } catch (e) {
    return false;
  }
}

export async function scanSubnet(ips, onFound, foundRef) {
  const chunks = chunkArray(ips, MAX_PARALLEL);

  for (const chunk of chunks) {
    if (foundRef.current) break;

    const promises = chunk.map(async ip => {
      if (await ping(ip)) {
        onFound(ip);
      }
    });

    await Promise.race([
      Promise.all(promises),
      new Promise(res => setTimeout(res, API_TIMEOUT + 100)),
    ]);

    if (promises.some(p => p === true)) break;
  }
}

export function chunkArray(array, size) {
  const result = [];

  for (let i = 0; i < array.length; i += size) {
    result.push(array.slice(i, i + size));
  }

  return result;
}

export function cleanSubtitleText(input) {
  return input.replace(/<[^>]*>/g, "").trim();
}

export const removeFileExtension = filename =>
  filename.replace(/\.[^/.]+$/, "");
