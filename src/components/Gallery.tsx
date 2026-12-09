import {
    useEffect,
    useRef,
    useState,
} from "react";

import {
    X,
    ChevronLeft,
    ChevronRight,
    Images,
} from "lucide-react";

import { wedding } from "../config";

type GalleryProps = {
    id?: string;
    background?: string;
};

export default function Gallery({
    id = "gallery",
    background,
}: GalleryProps) {
    const [failedImages, setFailedImages] =
        useState<string[]>([]);

    const [selectedImage, setSelectedImage] =
        useState<string | null>(null);

    const dialogRef = useRef<HTMLDialogElement>(null);

    const images = wedding.gallery.images.filter(
        (image) => !failedImages.includes(image)
    );

    const selectedIndex = selectedImage
        ? images.indexOf(selectedImage)
        : -1;

    const imageBackground =
        background || wedding.background;

    function openImage(image: string) {
        setSelectedImage(image);
        dialogRef.current?.showModal();
    }

    function closeImage() {
        dialogRef.current?.close();
        setSelectedImage(null);
    }

    function changeImage(direction: number) {
        setSelectedImage((current) => {
            if (!current || images.length === 0) {
                return null;
            }

            const index = images.indexOf(current);

            return images[
                (index + direction + images.length) %
                images.length
            ];
        });
    }

    const isOpen = selectedImage !== null;

    useEffect(() => {
        if (!isOpen) return;

        const previousOverflow =
            document.body.style.overflow;

        document.body.style.overflow = "hidden";

        return () => {
            document.body.style.overflow =
                previousOverflow;
        };
    }, [isOpen]);

    if (!wedding.gallery.enabled) {
        return null;
    }

    return (
        <section
            id={id}
            className="native-section gallery-section"
            style={{
                backgroundImage: imageBackground
                    ? `url("${imageBackground}")`
                    : undefined,
            }}
        >
            <div className="native-content reveal-content">
                <div className="section-ornament">
                    ✦ ───── ✦ ───── ✦
                </div>

                <h2 className="section-title">
                    {wedding.gallery.title}
                </h2>

                {wedding.gallery.description && (
                    <p className="gallery-description">
                        {wedding.gallery.description}
                    </p>
                )}

                {images.length > 0 ? (
                    <div className="gallery-grid">
                        {images.map((image, index) => (
                            <button
                                key={image}
                                type="button"
                                className="gallery-item"
                                aria-label={`Lihat foto ${index + 1}`}
                                onClick={() => openImage(image)}
                            >
                                <img
                                    src={image}
                                    alt={`${wedding.couple} - ${index + 1}`}
                                    loading="lazy"
                                    decoding="async"
                                    onError={() => {
                                        setFailedImages((previous) =>
                                            previous.includes(image)
                                                ? previous
                                                : [...previous, image]
                                        );
                                    }}
                                />
                            </button>
                        ))}
                    </div>
                ) : (
                    <div className="gallery-empty">
                        <Images size={32} />

                        <p>Gallery foto akan segera tersedia.</p>
                    </div>
                )}

                <p className="gallery-caption">
                    Every moment with you is a beautiful memory.
                </p>

                <div className="section-ornament bottom-ornament">
                    ✦ ───── ✦ ───── ✦
                </div>
            </div>

            <dialog
                ref={dialogRef}
                className="gallery-lightbox"
                aria-label="Gallery foto pernikahan"
                onClose={() => setSelectedImage(null)}
                onClick={(event) => {
                    if (event.target === event.currentTarget) {
                        closeImage();
                    }
                }}
                onKeyDown={(event) => {
                    if (event.key === "ArrowLeft") {
                        changeImage(-1);
                    }

                    if (event.key === "ArrowRight") {
                        changeImage(1);
                    }
                }}
            >
                {selectedImage && (
                    <div className="lightbox-content">
                        <button
                            type="button"
                            className="gallery-close"
                            aria-label="Tutup foto"
                            onClick={closeImage}
                        >
                            <X size={24} />
                        </button>

                        {images.length > 1 && (
                            <button
                                type="button"
                                className="gallery-prev"
                                aria-label="Foto sebelumnya"
                                onClick={() => changeImage(-1)}
                            >
                                <ChevronLeft size={28} />
                            </button>
                        )}

                        <img
                            className="gallery-full-image"
                            src={selectedImage}
                            alt={`Foto ${selectedIndex + 1}`}
                        />

                        {images.length > 1 && (
                            <button
                                type="button"
                                className="gallery-next"
                                aria-label="Foto berikutnya"
                                onClick={() => changeImage(1)}
                            >
                                <ChevronRight size={28} />
                            </button>
                        )}

                        <div className="gallery-counter">
                            {selectedIndex + 1} / {images.length}
                        </div>
                    </div>
                )}
            </dialog>
        </section>
    );
}