import React from "react";
import { useNavigate } from "react-router-dom";
import { FaGamepad, FaGlobe, FaUsers } from "react-icons/fa";

const getIcon = (id, size = 36, className = "") => {
    if (id === "sudoku")
        return <FaGamepad size={size} color="#2f6b62" className={className} />;
    if (id === "tourisme")
        return <FaGlobe size={size} color="#2f6b62" className={className} />;
    return <FaUsers size={size} color="#2f6b62" className={className} />;
};

export default function ProjectCard({ project }) {
    const navigate = useNavigate();
    const MAX_SKILLS = 4;

    const allSkills = [
        ...project.hardSkills.map((s) => ({ label: s, type: "hard" })),
        ...project.softSkills.map((s) => ({ label: s, type: "soft" })),
    ];

    return (
        <div
            onClick={() => navigate(`/projets/${project.id}`)}
            className="cursor-pointer bg-white rounded-lg p-4 shadow hover:shadow-lg transition-shadow duration-200 flex flex-col gap-3"
        >
            <div className="flex items-start justify-between">
                <div className="">{getIcon(project.id, 36)}</div>
                <div className="text-lg font-bold text-[#457f76]/30">
                    {project.number}
                </div>
            </div>
            <h3 className="text-lg font-semibold text-gray-900">
                {project.title}
            </h3>
            <p className="text-sm text-gray-600">{project.summary}</p>
            <div className="flex flex-wrap gap-2 mt-3">
                {allSkills.slice(0, MAX_SKILLS).map((s, i) => (
                    <span
                        key={i}
                        onClick={(e) => e.stopPropagation()}
                        className={`px-2 py-1 rounded-full text-xs ${
                            s.type === "hard"
                                ? "bg-[#e2f4f1] text-[#457f76] font-medium"
                                : "bg-gray-100 text-gray-700"
                        }`}
                    >
                        {s.label}
                    </span>
                ))}

                {allSkills.length > MAX_SKILLS && (
                    <span
                        onClick={(e) => e.stopPropagation()}
                        title={allSkills
                            .slice(MAX_SKILLS)
                            .map((s) => s.label)
                            .join(", ")}
                        className="px-2 py-1 bg-gray-200 text-gray-700 rounded-full text-xs font-medium"
                    >
                        +{allSkills.length - MAX_SKILLS}
                    </span>
                )}
            </div>
        </div>
    );
}
