import { useState, useRef, useEffect } from "react";
import { Music, Play, Pause, Volume2, VolumeX, ChevronDown, ChevronUp } from "lucide-react";
import { Slider } from "@/components/ui/slider";

export const PRESET_TRACKS = [
  { name: "A Thousand Years", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
  { name: "Perfect - Ed Sheeran Style", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
  { name: "Can't Help Falling in Love", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" },
  { name: "Romantic Piano", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3" },
  { name: "Wedding Waltz", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3" },
];

interface MusicPlayerProps {
  musicUrl?: string;
  musicName?: string;
  autoPlay?: boolean;
  compact?: boolean;
}

export default function MusicPlayer({ musicUrl, musicName, autoPlay = false, compact = false }: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [expanded, setExpanded] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const trackUrl = musicUrl || PRESET_TRACKS[0].url;
  const trackName = musicName || PRESET_TRACKS[0].name;

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume;
    audio.loop = true;

    const onTimeUpdate = () => setCurrentTime(audio.currentTime);
    const onLoadedMetadata = () => setDuration(audio.duration);
    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("loadedmetadata", onLoadedMetadata);

    if (autoPlay) {
      audio.play().then(() => setIsPlaying(true)).catch(() => {});
    }

    return () => {
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("loadedmetadata", onLoadedMetadata);
    };
  }, [autoPlay]);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = isMuted ? 0 : volume;
  }, [volume, isMuted]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) { audio.pause(); setIsPlaying(false); }
    else { audio.play().then(() => setIsPlaying(true)).catch(() => {}); }
  };

  const toggleMute = () => setIsMuted(!isMuted);

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m}:${sec.toString().padStart(2, "0")}`;
  };

  if (compact) {
    return (
      <div className="fixed bottom-4 right-4 z-50">
        <audio ref={audioRef} src={trackUrl} />
        <button
          onClick={togglePlay}
          className="w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-all"
          style={{ background: "rgba(192, 57, 43, 0.9)", backdropFilter: "blur(8px)" }}
        >
          {isPlaying ? <Pause className="w-5 h-5 text-white" /> : <Play className="w-5 h-5 text-white ml-0.5" />}
        </button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <audio ref={audioRef} src={trackUrl} />
      <div
        className="rounded-2xl shadow-2xl overflow-hidden transition-all duration-300"
        style={{
          background: "rgba(20, 10, 10, 0.9)",
          backdropFilter: "blur(16px)",
          border: "1px solid rgba(212, 175, 55, 0.3)",
          width: expanded ? "260px" : "auto",
        }}
      >
        <div className="flex items-center gap-3 p-3">
          <button
            onClick={togglePlay}
            className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-all hover:scale-110"
            style={{ background: "linear-gradient(135deg, #c0392b, #e74c3c)" }}
          >
            {isPlaying ? <Pause className="w-4 h-4 text-white" /> : <Play className="w-4 h-4 text-white ml-0.5" />}
          </button>

          {expanded && (
            <div className="flex-1 min-w-0">
              <p className="text-white text-xs font-medium truncate">{trackName}</p>
              <p className="text-amber-300/60 text-xs">{formatTime(currentTime)} / {formatTime(duration)}</p>
            </div>
          )}

          {!expanded && (
            <div className="flex items-center">
              <Music className="w-4 h-4 text-amber-300" />
            </div>
          )}

          <button onClick={toggleMute} className="text-amber-300/70 hover:text-amber-300 transition-colors">
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          <button onClick={() => setExpanded(!expanded)} className="text-amber-300/70 hover:text-amber-300 transition-colors">
            {expanded ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
          </button>
        </div>

        {expanded && (
          <div className="px-3 pb-3">
            <div className="mb-2">
              <Slider
                value={[volume * 100]}
                onValueChange={([v]) => setVolume(v / 100)}
                min={0} max={100} step={1}
                className="w-full"
              />
            </div>
            {duration > 0 && (
              <div className="w-full bg-white/10 rounded-full h-1">
                <div
                  className="h-1 rounded-full transition-all"
                  style={{ width: `${(currentTime / duration) * 100}%`, background: "linear-gradient(90deg, #c0392b, #d4af37)" }}
                />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
