import {
    useEffect,
    useRef,
    useState,
    type CSSProperties,
} from "react";

import { MapPin, AlertCircle } from "lucide-react";

import Countdown from "./Countdown";

import {
    wedding,
    type Section,
} from "../config";

type MediaSectionProps = {
    section: Section;
    enabled: boolean;
};

export default function MediaSection({
    section,
    enabled,
}: MediaSectionProps) {
    const sectionRef = useRef<HTMLElement>(null);

    const videoRef = useRef<HTMLVideoElement>(null);

    const [shouldLoad, setShouldLoad] = useState(false);

    const [loaded, setLoaded] = useState(false);

    const [failed, setFailed] = useState(false);

    const background =
        section.background || wedding.background;

    useEffect(() => {
        const element = sectionRef.current;

        if (!element || !enabled) return;

        if (!("IntersectionObserver" in window)) {
            setShouldLoad(true);
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setShouldLoad(true);

                    observer.disconnect();
                }
            },
            {
                rootMargin: "600px 0px",
            }
        );

        observer.observe(element);

        return () => observer.disconnect();
    }, [enabled]);

    useEffect(() => {
        const element = sectionRef.current;
        const video = videoRef.current;

        if (!element || !video || !shouldLoad || failed) {
            return;
        }

        let visible = false;

        function updatePlayback() {
            if (visible && enabled && !document.hidden) {
                void video?.play().catch(() => { });
            } else {
                video?.pause();
            }
        }

        if (!("IntersectionObserver" in window)) {
            visible = true;
            updatePlayback();

            return () => video.pause();
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                visible =
                    entry.isIntersecting &&
                    entry.intersectionRatio >= 0.25;

                if (visible) {
                    element.classList.add("entered");
                }

                updatePlayback();
            },
            {
                threshold: [0, 0.25, 0.6],
            }
        );

        observer.observe(element);

        document.addEventListener(
            "visibilitychange",
            updatePlayback
        );

        return () => {
            observer.disconnect();

            video.pause();

            document.removeEventListener(
                "visibilitychange",
                updatePlayback
            );
        };
    }, [enabled, shouldLoad, failed]);

    const overlayStyle: CSSProperties | undefined =
        section.overlayPosition
            ? {
                left: `${section.overlayPosition.x}%`,
                top: `${section.overlayPosition.y}%`,
                width: `${section.overlayPosition.width}%`,
            }
            : undefined;

    return (
        <section
            ref={sectionRef}
            id={section.id}
            aria-label={section.label}
            className="media-section"
            style={{
                backgroundImage: background
                    ? `url("${background}")`
                    : undefined,
            }}
        >
            <div className="media-wrapper">
                {shouldLoad && !loaded && !failed && (
                    <div className="video-loading">
                        <div className="loading-spinner" />
                    </div>
                )}

                {shouldLoad && !failed && (
                    <video
                        ref={videoRef}
                        src={section.video}
                        className={`media-video ${loaded ? "video-ready" : ""
                            }`}
                        muted
                        loop
                        playsInline
                        preload="auto"
                        disablePictureInPicture
                        disableRemotePlayback
                        onLoadedData={() => setLoaded(true)}
                        onError={() => setFailed(true)}
                    />
                )}

                {failed && (
                    <div className="video-error">
                        <AlertCircle size={26} />

                        <h2>{section.label}</h2>

                        <p>
                            Video belum dapat dimuat.
                        </p>

                        <button
                            type="button"
                            className="action"
                            onClick={() => {
                                setLoaded(false);
                                setFailed(false);
                                setShouldLoad(true);
                            }}
                        >
                            Coba Lagi
                        </button>
                    </div>
                )}

                {loaded &&
                    !failed &&
                    section.overlay === "countdown" && (
                        <div
                            className="countdown-overlay"
                            style={overlayStyle}
                        >
                            <p className="countdown-label">
                                Counting Days
                            </p>

                            <Countdown />
                        </div>
                    )}

                {loaded &&
                    !failed &&
                    section.overlay === "maps" &&
                    section.mapsUrl && (
                        <a
                            href={section.mapsUrl}
                            className="maps-button maps-overlay"
                            style={overlayStyle}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <MapPin size={16} />

                            {section.mapsButtonText ||
                                "Lokasi Acara"}
                        </a>
                    )}
            </div>
        </section>
    );
}