import React, { useMemo, useState } from "react";
import ProjectCard from "../components/ProjectCard";
import { PROJECTS, COMPETENCES_BUT } from "../data/projects";
import { FaGamepad, FaGlobeEurope, FaFolderOpen } from "react-icons/fa";

const ICONS = {
    game: FaGamepad,
    globe: FaGlobeEurope,
    folder: FaFolderOpen,
};

export default function ProjectList() {
    const [selectedCompetence, setSelectedCompetence] = useState(null);
    const [page, setPage] = useState(1);
    const PER_PAGE = 6;

    const filtered = useMemo(() => {
        if (!selectedCompetence) return PROJECTS;
        return PROJECTS.filter((p) =>
            p.competences.includes(selectedCompetence)
        );
    }, [selectedCompetence]);

    const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
    const pageItems = useMemo(() => {
        const start = (page - 1) * PER_PAGE;
        const end = start + PER_PAGE;
        return filtered.slice(start, end);
    }, [filtered, page]);

    return (
        <div className="container mx-auto px-6 py-12">
            <div className="text-center mb-8">
                <h2 className="text-4xl font-bold text-gray-900 mb-2">
                    Projets
                </h2>
                <p className="text-gray-600">
                    Filtrer par compétence du BUT ou naviguer entre les pages.
                </p>
            </div>

            <div className="mb-6 flex flex-wrap gap-2 justify-center">
                <button
                    onClick={() => {
                        setSelectedCompetence(null);
                        setPage(1);
                    }}
                    className={`px-3 py-1 rounded-full ${
                        !selectedCompetence
                            ? "bg-[#457f76] text-white"
                            : "bg-[#e2f4f1] text-[#457f76]"
                    }`}
                >
                    Tous
                </button>
                {COMPETENCES_BUT.map((c) => (
                    <button
                        key={c}
                        onClick={() => {
                            setSelectedCompetence(c);
                            setPage(1);
                        }}
                        className={`px-3 py-1 rounded-full ${
                            selectedCompetence === c
                                ? "bg-[#457f76] text-white"
                                : "bg-[#e2f4f1] text-[#457f76]"
                        }`}
                    >
                        {c}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {pageItems.map((p) => (
                    <ProjectCard key={p.id} project={p} />
                ))}
            </div>

            <div className="absolute bottom-4 inset-x-0 flex items-center justify-center gap-4">
                <button
                    onClick={() => setPage((s) => Math.max(1, s - 1))}
                    className="px-4 py-2 bg-white border rounded-md"
                    disabled={page === 1}
                >
                    Précédent
                </button>
                <span>
                    Page {page} / {totalPages}
                </span>
                <button
                    onClick={() => setPage((s) => Math.min(totalPages, s + 1))}
                    className="px-4 py-2 bg-white border rounded-md"
                    disabled={page === totalPages}
                >
                    Suivant
                </button>
            </div>
        </div>
    );
}
