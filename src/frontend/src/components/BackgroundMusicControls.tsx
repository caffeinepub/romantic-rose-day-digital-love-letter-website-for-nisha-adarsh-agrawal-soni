import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Volume2, VolumeX, Play, Pause } from 'lucide-react';

interface BackgroundMusicControlsProps {
  audioSrc: string;
  theme?: 'rose' | 'promise';
}

const BackgroundMusicControls = ({ audioSrc, theme = 'rose' }: BackgroundMusicControlsProps) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [showPlayPrompt, setShowPlayPrompt] = useState(false);

  useEffect(() => {
    // Create audio element
    const audio = new Audio(audioSrc);
    audio.loop = true;
    audio.muted = true;
    audioRef.current = audio;

    // Try autoplay (muted)
    const attemptAutoplay = async () => {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch (error) {
        // Autoplay blocked, show manual play prompt
        setShowPlayPrompt(true);
      }
    };

    attemptAutoplay();

    return () => {
      audio.pause();
      audio.src = '';
    };
  }, [audioSrc]);

  const togglePlay = async () => {
    if (!audioRef.current) return;

    try {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        await audioRef.current.play();
        setIsPlaying(true);
        setShowPlayPrompt(false);
      }
    } catch (error) {
      console.error('Playback error:', error);
    }
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    
    const newMutedState = !isMuted;
    audioRef.current.muted = newMutedState;
    setIsMuted(newMutedState);
  };

  const isPromise = theme === 'promise';

  return (
    <TooltipProvider>
      <div className="fixed top-20 right-4 z-40 flex flex-col gap-2">
        {showPlayPrompt && (
          <div
            className={`backdrop-blur-sm px-4 py-2 rounded-lg text-sm mb-2 animate-fade-in ${
              isPromise
                ? 'bg-promise-ivory/95 text-promise-text shadow-promise'
                : 'bg-rose-900/95 text-rose-100 shadow-romantic'
            }`}
          >
            Click play for music 🎵
          </div>
        )}
        
        <div
          className={`flex flex-col gap-2 backdrop-blur-sm p-2 rounded-lg ${
            isPromise
              ? 'bg-promise-ivory/80 shadow-promise'
              : 'bg-rose-950/80 shadow-romantic'
          }`}
        >
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                size="icon"
                variant="ghost"
                onClick={togglePlay}
                className={
                  isPromise
                    ? 'text-promise-text hover:text-promise-text-dark hover:bg-promise-blush/30'
                    : 'text-rose-200 hover:text-rose-100 hover:bg-rose-900/50'
                }
              >
                {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
              </Button>
            </TooltipTrigger>
            <TooltipContent side="left">
              <p>{isPlaying ? 'Pause music' : 'Play music'}</p>
            </TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                size="icon"
                variant="ghost"
                onClick={toggleMute}
                className={
                  isPromise
                    ? 'text-promise-text hover:text-promise-text-dark hover:bg-promise-blush/30'
                    : 'text-rose-200 hover:text-rose-100 hover:bg-rose-900/50'
                }
              >
                {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
              </Button>
            </TooltipTrigger>
            <TooltipContent side="left">
              <p>{isMuted ? 'Unmute' : 'Mute'}</p>
            </TooltipContent>
          </Tooltip>
        </div>
      </div>
    </TooltipProvider>
  );
};

export default BackgroundMusicControls;
