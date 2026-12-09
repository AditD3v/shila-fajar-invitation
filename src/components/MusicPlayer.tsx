import {
    forwardRef,
    useImperativeHandle,
    useRef,
    useState,
} from "react";

import { Music, Play, Pause } from "lucide-react";

import { wedding } from "../config";

export type MusicPlayerHandle = {
    play: () => void;
    pause: () => void;
};

type MusicPlayerProps = {
    visible: boolean;
};

const MusicPlayer = forwardRef<
    MusicPlayerHandle,
    MusicPlayerProps
>(function MusicPlayer({ visible }, ref) {
    const audioRef = useRef<HTMLAudioElement>(null);

    const initializedRef = useRef(false);

    const [playing, setPlaying] = useState(false);

    const [audioError, setAudioError] = useState(false);

    function setStartPosition(audio: HTMLAudioElement) {
        const startAt = Math.max(
            0,
            wedding.music.startAt
        );

        if (!Number.isFinite(audio.duration)) {
            return;
        }

        audio.currentTime =
            startAt < audio.duration
                ? startAt
                : 0;

        initializedRef.current = true;
    }

    function playMusic() {
        if (!wedding.music.enabled) return;

        const audio = audioRef.current;

        if (!audio) return;

        audio.volume = Math.max(
            0,
            Math.min(1, wedding.music.volume)
        );

        setAudioError(false);

        if (audio.error) {
            initializedRef.current = false;

            audio.load();
        }

        if (!initializedRef.current) {
            setStartPosition(audio);
        }

        void audio.play().catch((error) => {
            if (
                error instanceof DOMException &&
                error.name === "AbortError"
            ) {
                return;
            }

            console.error("Music playback error:", error);

            setPlaying(false);

            setAudioError(true);
        });
    }

    function pauseMusic() {
        audioRef.current?.pause();
    }

    function toggleMusic() {
        const audio = audioRef.current;

        if (!audio) return;

        if (audio.paused) {
            playMusic();
        } else {
            pauseMusic();
        }
    }

    function handleEnded() {
        setPlaying(false);

        const audio = audioRef.current;

        if (!audio || !wedding.music.loop) {
            return;
        }

        initializedRef.current = false;

        setStartPosition(audio);

        playMusic();
    }

    useImperativeHandle(ref, () => ({
        play: playMusic,
        pause: pauseMusic,
    }));

    if (!wedding.music.enabled) return null;

    return (
        <>
            <audio
                ref={audioRef}
                src={wedding.music.src}
                preload="auto"
                loop={false}
                onLoadedMetadata={(event) => {
                    if (!initializedRef.current) {
                        setStartPosition(event.currentTarget);
                    }
                }}
                onPlaying={() => {
                    setPlaying(true);
                    setAudioError(false);
                }}
                onPause={() => setPlaying(false)}
                onEnded={handleEnded}
                onError={() => {
                    initializedRef.current = false;
                    setPlaying(false);
                    setAudioError(true);
                }}
            />

            {visible && (
                <>
                    <button
                        type="button"
                        className="music-control"
                        onClick={toggleMusic}
                        aria-label={
                            playing
                                ? "Jeda musik"
                                : "Putar musik"
                        }
                        aria-pressed={playing}
                    >
                        {playing ? (
                            <Pause size={17} />
                        ) : audioError ? (
                            <Music size={17} />
                        ) : (
                            <Play
                                size={17}
                                fill="currentColor"
                            />
                        )}
                    </button>

                    {audioError && (
                        <div
                            className="audio-note"
                            role="status"
                        >
                            Musik belum dapat diputar.
                            Ketuk tombol untuk mencoba lagi.
                        </div>
                    )}
                </>
            )}
        </>
    );
});

export default MusicPlayer;