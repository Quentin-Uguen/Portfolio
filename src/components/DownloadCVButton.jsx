import { useEffect, useState } from "react";
import { FaDownload } from "react-icons/fa";

export default function DownloadCVButton() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const onScroll = () => {
            setVisible(window.scrollY > 890);
        };

        window.addEventListener("scroll", onScroll);
        return () => {
            window.removeEventListener("scroll", onScroll);
        };
    }, []);

    const handleClick = (e) => {
        e.preventDefault(); // Empêche le comportement par défaut

        const url = "/cv/Quentin_Uguen_CV.pdf";

        // Ouvre le PDF dans un nouvel onglet
        window.open(url, "_blank");

        // Force le téléchargement
        const link = document.createElement("a");
        link.href = url;
        link.download = "Quentin_Uguen_CV.pdf";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <button
            onClick={handleClick}
            className={`
                fixed bottom-6 right-6 z-50
                bg-[#457f76] text-white
                rounded-full p-4
                shadow-lg
                transition-all duration-300 ease-out
                hover:-translate-x-1
                ${visible
                    ? "opacity-100 translate-y-0 pointer-events-auto"
                    : "opacity-0 translate-y-6 pointer-events-none"
                }
            `}
        >
            <div className="flex items-center gap-3 font-semibold">
                <FaDownload />
                <span>Télécharger mon CV</span>
            </div>
        </button>
    );
}
