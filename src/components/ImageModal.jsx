import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

export default function ImageModal({ images, index, onClose, setIndex }) {
    const prev = () =>
        setIndex((index - 1 + images.length) % images.length);

    const next = () =>
        setIndex((index + 1) % images.length);

    return (
        <div className="fixed inset-0 z-50 bg-black/80">
            {/* Fond cliquable */}
            <div
                className="absolute inset-0"
                onClick={onClose}
            />

            {/* Image centrée */}
            <div className="fixed inset-0 flex items-center justify-center pointer-events-none">
                <img
                    src={images[index].src}
                    alt={images[index].alt}
                    className="
                        max-h-[90vh]
                        max-w-[90vw]
                        object-contain
                        rounded-lg
                        pointer-events-auto
                    "
                />
            </div>

            {/* Flèche gauche */}
            {images.length > 1 && (
                <button
                    onClick={prev}
                    className="
                        fixed left-6 top-1/2 -translate-y-1/2
                        bg-white/90 hover:bg-white
                        p-4 rounded-full
                        z-50
                    "
                >
                    <FaArrowLeft size={20} />
                </button>
            )}

            {/* Flèche droite */}
            {images.length > 1 && (
                <button
                    onClick={next}
                    className="
                        fixed right-6 top-1/2 -translate-y-1/2
                        bg-white/90 hover:bg-white
                        p-4 rounded-full
                        z-50
                    "
                >
                    <FaArrowRight size={20} />
                </button>
            )}

            {/* Croix */}
            <button
                onClick={onClose}
                className="
                    fixed top-6 right-6
                    text-white text-3xl
                    z-50
                    hover:scale-110 transition
                "
            >
                ✕
            </button>
        </div>
    );
}
