import React, { useEffect } from "react";
import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { PROJECTS } from "../data/projects";
import {
    FaGamepad,
    FaGlobe,
    FaUsers,
    FaLaptopCode,
    FaArrowLeft,
    FaArrowRight,
} from "react-icons/fa";
import {
    SiReact,
    SiPython,
    SiPostgresql,
    SiDocker,
    SiPhp,
    SiC,
    SiFastapi,
    SiFigma,
    SiDjango,
    SiTypescript,
    SiDoxygen,
    SiHtml5,
    SiCss3,
    SiJavascript,
    SiGit,
    SiJira,
    SiGitlab,
    SiGrafana,
    SiTailwindcss,
} from "react-icons/si";
import ImageModal from "../components/ImageModal";

const getBigIcon = (id, size = 80) => {
    if (id === "sudoku") return <FaGamepad size={size} color="#2f6b62" />;
    if (id === "tourisme") return <FaGlobe size={size} color="#2f6b62" />;
    return <FaUsers size={size} color="#2f6b62" />;
};

/**
 * Mapping de la tech vers l'icône et la couleur
 */
const techIcons = {
    react: { icon: SiReact, color: "#61dafb" },
    python: { icon: SiPython, color: "#3776ab" },
    postgres: { icon: SiPostgresql, color: "#336791" },
    postgresql: { icon: SiPostgresql, color: "#336791" },
    docker: { icon: SiDocker, color: "#2496ed" },
    php: { icon: SiPhp, color: "#777bb4" },
    c: { icon: SiC, color: "#a8b9cc" },
    fastapi: { icon: SiFastapi, color: "#009688" },
    figma: { icon: SiFigma, color: "#f24e1e" },
    django: { icon: SiDjango, color: "#092e20" },
    typescript: { icon: SiTypescript, color: "#3178c6" },
    doxygen: { icon: SiDoxygen, color: "#2c4aa8", sizeMultiplier: 1.5 },
    html: { icon: SiHtml5, color: "#e34f26" },
    css: { icon: SiCss3, color: "#1572b6" },
    javascript: { icon: SiJavascript, color: "#efd81d" },
    js: { icon: SiJavascript, color: "#efd81d" },
    git: { icon: SiGit, color: "#f05032" },
    jira: { icon: SiJira, color: "#0052cc" },

    gitlab: { icon: SiGitlab, color: "#fc6d26" },
    grafana: { icon: SiGrafana, color: "#f46800" },
    tailwind: { icon: SiTailwindcss, color: "#38bdf8" },
};

/**
 * Retourne l'icône pour une tech donnée
 */
const getTechIcon = (tech, size = 28) => {
    if (!tech) return <FaLaptopCode size={size} color="#2f6b62" />;

    const key = tech.toLowerCase();
    const match = Object.keys(techIcons)
        .sort((a, b) => b.length - a.length) // plus long d'abord
        .find((k) => key.includes(k));

    if (!match) return <FaLaptopCode size={size} color="#2f6b62" />;

    const { icon: Icon, color, sizeMultiplier = 1 } = techIcons[match];
    return <Icon size={size * sizeMultiplier} color={color} />;
};

const ImageOrText = ({ src, alt }) => {
    const [hasError, setHasError] = useState(false);

    if (!src || hasError) {
        return (
            <div className="text-gray-400 text-sm text-center">
                Aucune image disponible
            </div>
        );
    }

    return (
        <img
            src={src}
            alt={alt}
            onError={() => setHasError(true)}
            className="object-contain w-full h-full"
        />
    );
};

export default function ProjectDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const index = PROJECTS.findIndex((p) => p.id === id);
    const project = PROJECTS[index];

    const [isOpen, setIsOpen] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }

        // nettoyage quand le composant se démonte
        return () => {
            document.body.style.overflow = "auto";
        };
    }, [isOpen]);


    if (!project) {
        return (
            <div className="container mx-auto px-6 py-12">
                <p>Projet introuvable.</p>
                <button
                    onClick={() => navigate("/projets")}
                    className="mt-4 px-4 py-2 bg-[#457f76] text-white rounded"
                >
                    Retour
                </button>
            </div>
        );
    }

    const prev = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
    const next = PROJECTS[(index + 1) % PROJECTS.length];

    return (
        <div className="min-h-screen bg-white">
            {/* Hero */}
            <header className="relative bg-gradient-to-r from-[#eaf7f5] to-white">
                <div className="container mx-auto px-6 py-20 flex flex-col lg:flex-row items-top gap-8">
                    <div className="flex-1">
                        <div className="my-4">
                            <button
                                onClick={() => navigate(-1)}
                                className="w-26 px-4 py-2 border border-[#457f76] text-[#457f76]
                                        hover:bg-[#457f76] hover:text-white
                                        hover:-translate-x-1
                                        rounded transition-all duration-300 ease-out"
                            >
                                <span className="flex items-center gap-4">
                                    <FaArrowLeft />
                                    Retour
                                </span>
                            </button>
                        </div>
                        <div className="text-6xl lg:text-8xl font-extrabold text-[#457f76]/20 leading-none">
                            {project.number}
                        </div>
                        <div className="flex items-center gap-4 text-4xl mt-4">
                            <div>{getBigIcon(project.id, 50)}</div>
                            <h1 className="lg:text-5xl font-bold text-gray-900">
                                {project.title}
                            </h1>
                        </div>
                        <div className="mt-4">
                            <p className="text-gray-700 mt-3 max-w-2xl">
                                {project.summary}
                            </p>
                            <div className="mt-4 flex flex-wrap gap-2">
                                {project.tags.map((t, i) => (
                                    <span
                                        key={i}
                                        className="px-3 py-1 bg-[#e2f4f1] text-[#457f76] rounded-full text-sm font-medium"
                                    >
                                        {t}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="w-full lg:w-96">
                        <div className="bg-white rounded-xl p-6 shadow-md">
                            <div className="text-sm text-[#457f76] font-semibold mb-2">
                                Détails
                            </div>
                            <div className="text-gray-700 mb-2">
                                Compétences liées :
                            </div>
                            <div className="flex flex-wrap gap-2 mb-4">
                                {project.competences.map((c, i) => (
                                    <span
                                        key={i}
                                        className="px-2 py-1 bg-[#f3fbfa] text-[#457f76] rounded-full text-xs"
                                    >
                                        {c}
                                    </span>
                                ))}
                            </div>
                            <div className="text-gray-700">Hard skills</div>
                            <div className="flex flex-wrap gap-2 mb-3">
                                {project.hardSkills.map((h, i) => (
                                    <span
                                        key={i}
                                        className="px-2 py-1 bg-[#e2f4f1] text-[#457f76] rounded-full text-xs"
                                    >
                                        {h}
                                    </span>
                                ))}
                            </div>
                            <div className="text-gray-700">Soft skills</div>
                            <div className="flex flex-wrap gap-2">
                                {project.softSkills.map((s, i) => (
                                    <span
                                        key={i}
                                        className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs"
                                    >
                                        {s}
                                    </span>
                                ))}
                            </div>
                        </div>
                        <div className="mt-6 flex gap-3">
                            <button
                                onClick={() => navigate(`/projets/${prev.id}`)}
                                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-white border rounded hover:shadow transition"
                            >
                                <FaArrowLeft />
                                <span>{prev.title}</span>
                            </button>

                            <button
                                onClick={() => navigate(`/projets/${next.id}`)}
                                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-[#457f76] text-white rounded hover:bg-[#3a6b63] transition"
                            >
                                <span>{next.title}</span>
                                <FaArrowRight />
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Content */}
            <main className="container mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                    <section className="mb-4">
                        <h2 className="text-2xl font-bold mb-3">
                            Présentation
                        </h2>
                        <p className="text-gray-700 mb-4">
                            {project.description}
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                            {/* Gallery placeholders */}
                            {project.images?.map((img, index) => (
                                <div
                                    key={img.src || img.alt}
                                    onClick={() => {
                                        setCurrentIndex(index);
                                        setIsOpen(true);
                                    }}
                                    className="bg-[#f8faf9] rounded-lg border flex items-center justify-center 
                   h-56 overflow-hidden cursor-pointer hover:scale-[1.02] transition"
                                >
                                    <ImageOrText src={img.src} alt={img.alt} />
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="mb-8">
                        <h3 className="text-xl font-semibold mb-3">
                            Ce que j'ai fait
                        </h3>
                        <ul className="list-disc list-inside text-gray-700 space-y-2">
                            {project.details.map((d, i) => (
                                <li key={i}>{d}</li>
                            ))}
                        </ul>
                    </section>

                    {/* <section>
                        <h3 className="text-xl font-semibold mb-3">
                            Notes techniques
                        </h3>
                        <p className="text-gray-700 mb-4">
                            Petit paragraphe expliquant les choix techniques,
                            contraintes et apprentissages.
                        </p>
                        <div className="bg-[#f7fffd] border-l-4 border-[#457f76] p-4 rounded">
                            <p className="text-sm text-gray-700">
                                Exemple : J'ai choisi PostgreSQL pour la
                                robustesse des transactions et Docker pour
                                faciliter le déploiement.
                            </p>
                        </div>
                    </section> */}
                </div>
                {(project.link?.length > 0 ||
                    project.techLogos?.length > 0) && (
                    <aside>
                        <div className="bg-white rounded-xl p-6 shadow-md">
                            {project.techLogos &&
                                project.techLogos.length > 0 && (
                                    <div className="mb-6">
                                        <h4 className="font-semibold mb-3">
                                            Technologies
                                        </h4>
                                        <div className="grid grid-cols-3 gap-3">
                                            {project.techLogos.map((t, i) => (
                                                <div
                                                    key={i}
                                                    className="flex flex-col items-center gap-2 p-3 bg-[#f3f7f6] rounded"
                                                >
                                                    <div className="w-12 h-12 flex items-center justify-center text-xl">
                                                        {getTechIcon(t)}
                                                    </div>
                                                    <div className="text-xs text-gray-600">
                                                        {t}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            {project.link && project.link.length > 0 && (
                                <div>
                                    <h5 className="font-semibold mb-2">
                                        Liens
                                    </h5>
                                    <div className="flex flex-col gap-2">
                                        {project.link.map((l, i) => (
                                            <a
                                                key={i}
                                                href={l.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-[#457f76] text-sm hover:underline"
                                            >
                                                {l.label}
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </aside>
                )}
            </main>
            {isOpen && (
                <ImageModal
                    images={project.images}
                    index={currentIndex}
                    setIndex={setCurrentIndex}
                    onClose={() => setIsOpen(false)}
                />
            )}
        </div>
    );
}
