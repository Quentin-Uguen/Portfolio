import React, { useEffect, useState } from "react";
import {
    BrowserRouter as Router,
    Routes,
    Route,
    Link,
    useNavigate,
    useLocation,
} from "react-router-dom";
import ProjectList from "./pages/ProjectList";
import ProjectDetail from "./pages/ProjectDetail";
import { PROJECTS } from "./data/projects";
import {
    FaBullseye,
    FaSearch,
    FaSyncAlt,
    FaBolt,
    FaGlobe,
    FaLaptopCode,
    FaDatabase,
    FaCogs,
    FaPaintBrush,
    FaTasks,
    FaEnvelope,
    FaPhone,
    FaMapMarkerAlt,
    FaLinkedin,
    FaGithub,
    FaRunning,
    FaLaptop,
    FaLeaf,
} from "react-icons/fa";
import ProjectCard from "./components/ProjectCard";
import DownloadCVButton from "./components/DownloadCVButton";

// Navbar Component
const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState("accueil");
    const navigate = useNavigate();
    const location = useLocation();

    const navItems = [
        { id: "accueil", label: "Accueil" },
        { id: "competences", label: "Compétences" },
        { id: "experiences", label: "Expériences" },
        { id: "projets", label: "Projets" },
        { id: "contact", label: "Contact" },
    ];

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id);
                    }
                });
            },
            {
                threshold: 0.5,
            }
        );

        navItems.forEach((item) => {
            const section = document.getElementById(item.id);
            if (section) observer.observe(section);
        });

        return () => observer.disconnect();
    }, []);

    return (
        <nav
            className={`fixed top-0 w-full z-50 transition-all duration-300 ${
                scrolled
                    ? "bg-white/90 backdrop-blur-md shadow-md"
                    : "bg-transparent"
            }`}
        >
            <div className="container mx-auto px-6 py-4">
                <div className="flex items-center justify-between">
                    <div className="text-2xl font-bold text-[#457f76]">QU.</div>

                    <ul className="flex gap-8">
                        {navItems.map((item) => {
                            const isActive = item.router
                                ? location.pathname.startsWith("/projets")
                                : activeSection === item.id;

                            return (
                                <li key={item.id}>
                                    {item.router ? (
                                        <button
                                            onClick={() =>
                                                navigate(`/${item.id}`)
                                            }
                                            className="text-gray-700 hover:text-[#457f76] font-medium"
                                        >
                                            {item.label}
                                        </button>
                                    ) : (
                                        <a
                                            href={`#${item.id}`}
                                            onClick={(e) => {
                                                e.preventDefault();
                                                if (location.pathname !== "/") {
                                                    navigate("/");
                                                    setTimeout(() => {
                                                        document
                                                            .getElementById(
                                                                item.id
                                                            )
                                                            ?.scrollIntoView({
                                                                behavior:
                                                                    "smooth",
                                                            });
                                                    }, 100);
                                                } else {
                                                    document
                                                        .getElementById(item.id)
                                                        ?.scrollIntoView({
                                                            behavior: "smooth",
                                                        });
                                                }
                                            }}
                                            className={`
                                                relative font-medium transition-colors
                                                ${
                                                    isActive
                                                        ? "text-[#457f76]"
                                                        : "text-gray-700 hover:text-[#457f76]"
                                                }
                                            `}
                                        >
                                            {item.label}

                                            {/* underline animé */}
                                            <span
                                                className={`
                                                    absolute left-0 -bottom-1 h-[2px] bg-[#457f76]
                                                    transition-all duration-300
                                                    ${
                                                        isActive
                                                            ? "w-full"
                                                            : "w-0 group-hover:w-full"
                                                    }
                                                `}
                                            />
                                        </a>
                                    )}
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </div>
        </nav>
    );
};

// Hero Section Component
const Hero = () => {
    const [displayText, setDisplayText] = useState("");
    const fullText = "Alternant chez Atout Groupe";

    useEffect(() => {
        let i = 0;
        const timer = setInterval(() => {
            if (i < fullText.length) {
                setDisplayText(fullText.slice(0, i + 1));
                i++;
            } else {
                clearInterval(timer);
            }
        }, 100);
        return () => clearInterval(timer);
    }, []);

    return (
        <section
            id="accueil"
            className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-[#f6fbfa] to-white"
        >
            {/* Formes géométriques */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-20 left-10 w-64 h-64 bg-[#457f76]/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#457f76]/5 rounded-full blur-3xl"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#457f76]/5 rotate-45"></div>
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col lg:flex-row items-center justify-around gap-4 lg:gap-2">
                    <div className="">
                        <div className="space-y-4">
                            <p className="text-lg text-gray-600">
                                Bonjour, je suis
                            </p>
                            <h1 className="text-5xl lg:text-7xl font-bold text-gray-900">
                                Quentin Uguen
                            </h1>
                            <p className="text-2xl text-[#457f76] font-medium h-8">
                                {displayText}
                                <span className="animate-pulse">|</span>
                            </p>
                            <div className="flex gap-3 pt-2">
                                {[
                                    { label: "20 ans" },
                                    { label: "Full Stack" },
                                    { label: "BUT Informatique" },
                                ].map((p, i) => (
                                    <div
                                        key={i}
                                        className="px-4 py-2 bg-white text-[#457f76] rounded-full shadow-md text-sm font-semibold"
                                    >
                                        {p.label}
                                    </div>
                                ))}
                            </div>
                            <div className="flex gap-4 pt-4">
                                <a
                                    href="#contact"
                                    className="px-8 py-3 bg-[#457f76] text-white rounded-lg font-medium hover:bg-[#3a6b63] transition-colors duration-200"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        document
                                            .querySelector("#contact")
                                            ?.scrollIntoView({
                                                behavior: "smooth",
                                            });
                                    }}
                                >
                                    Me contacter
                                </a>
                                <Link
                                    to="/projets"
                                    className="px-8 py-3 bg-white text-[#457f76] border-2 border-[#457f76] rounded-lg font-medium hover:bg-[#e2f4f1] transition-colors duration-200"
                                >
                                    Voir mes projets
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* profile image on the right (round) and small info pills */}
                    <img
                        src="/images/moi_fond_blanc.png"
                        alt="Quentin Uguen"
                        className="
                            w-64 h-64
                            lg:w-96 lg:h-96
                            xl:w-[420px] xl:h-[420px]
                            rounded-full object-cover
                            shadow-lg border-4 border-white
                        "
                    />
                </div>
            </div>
        </section>
    );
};

// About Section Component
const About = () => {
    const skills = [
        {
            icon: <FaBullseye size={36} className="mx-auto" />,
            title: "Autonomie",
            desc: "Capacité à mener des projets de A à Z",
        },
        {
            icon: <FaSearch size={36} className="mx-auto" />,
            title: "Sens du détail",
            desc: "Attention particulière à la qualité du code",
        },
        {
            icon: <FaSyncAlt size={36} className="mx-auto" />,
            title: "Adaptabilité",
            desc: "Capacité à apprendre rapidement",
        },
        {
            icon: <FaBolt size={36} className="mx-auto" />,
            title: "Persévérance",
            desc: "Patience face aux défis techniques",
        },
    ];

    return (
        <section id="about" className="py-10 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-gray-900 mb-4">
                        À propos
                    </h2>
                    <p className="text-lg text-gray-600 max-w-4xl mx-auto">
                        Étudiant en informatique, intéressé par le développement d’applications et le web. 
                        J’aime apprendre de nouvelles choses, travailler sur des projets 
                        concrets et améliorer progressivement mes compétences.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {skills.map((skill, idx) => (
                        <div
                            key={idx}
                            className="bg-[#e2f4f1] rounded-xl p-6 text-center transition-shadow duration-300"
                        >
                            <div className="text-4xl mb-4">{skill.icon}</div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                {skill.title}
                            </h3>
                            <p className="text-gray-600">{skill.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

// Competences Section Component
const Competences = () => {
    const categories = [
        {
            icon: <FaGlobe className="text-2xl" />,
            title: "Web",
            tags: [
                "HTML",
                "CSS",
                "JavaScript",
                "PHP",
                "Tailwind CSS",
                "SCSS",
                "Angular",
                "VueJs",
            ],
        },
        {
            icon: <FaLaptopCode className="text-2xl" />,
            title: "Logiciel",
            tags: ["Python", "C", "Java"],
        },
        {
            icon: <FaDatabase className="text-2xl" />,
            title: "Base de données",
            tags: ["PostgreSQL", "UML", "Tutorial D"],
        },
        {
            icon: <FaCogs className="text-2xl" />,
            title: "Système",
            tags: ["Docker", "Bash", "Powershell", "Linux", "Windows"],
        },
        {
            icon: <FaPaintBrush className="text-2xl" />,
            title: "Conception",
            tags: ["Figma", "Maquettage", "UX/UI", "Canva"],
        },
        {
            icon: <FaTasks className="text-2xl" />,
            title: "Gestion de projets",
            tags: ["Scrum", "Méthode agile", "Click Up", "Jira", "Git"],
        },
    ];

    return (
        <section
            id="competences"
            className="py-10 bg-gradient-to-b from-white to-[#f6fbfa]"
        >
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-gray-900 mb-4">
                        Compétences
                    </h2>
                    <p className="text-lg text-gray-600">
                        Technologies et outils que je maîtrise
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {categories.map((cat, idx) => (
                        <div
                            key={idx}
                            className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow duration-300"
                        >
                            <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                                <span className="text-2xl">{cat.icon}</span>
                                {cat.title}
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {cat.tags.map((tag, tidx) => (
                                    <span
                                        key={tidx}
                                        className="px-3 py-1 bg-[#e2f4f1] text-[#457f76] rounded-full text-sm font-medium"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

// Experiences Section Component
const Experiences = () => {
    const [expanded, setExpanded] = useState(false);

    const experiences = [
        {
            date: "Septembre 2025 - Août 2026",
            title: "Développeur en Alternance",
            company: "Atout Groupe | Plabennec",
            description:
                "Participation au développement et à l'évolution de l'application métier de l'entreprise",
            tasks: [
                "Maintenance et amélioration des fonctionnalités existantes",
                "Développement de nouvelles interfaces et composants (Angular)",
                "Intégration avec les services back-end",
                "Participation aux revues de code et à l'amélioration continue",
            ],
            tags: ["Angular", "TypeScript", "HTML", "CSS"],
        },
        {
            date: "Avril - Juin 2025",
            title: "Développeur Stagiaire",
            company: "SERMETA | Morlaix",
            description:
                "Refonte complète de l'annuaire interne de l'entreprise",
            tasks: [
                "Analyse de l'existant et création de maquettes (Figma)",
                "Développement Full Stack (FastAPI, React, PostgreSQL)",
                "Mise en place de l'infrastructure (Docker, Portainer)",
                "Collaboration sur divers projets internes",
            ],
            tags: ["FastAPI", "React", "PostgreSQL", "Docker"],
        },
        {
            date: "Saison Estivale 2023-2025",
            title: "Employé Polyvalent",
            company: "Centre E.Leclerc | Saint-Pol-de-Léon",
            description: "Gestion des stocks et mise en rayon",
            tasks: [],
            tags: [],
        },
    ];

    const visible = expanded ? experiences : experiences.slice(0, 1);

    return (
        <section id="experiences" className="pt-14 pb-5 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-gray-900 mb-4">
                        Expériences
                    </h2>
                    <p className="text-lg text-gray-600">
                        Mon parcours professionnel
                    </p>
                </div>

                <div className="max-w-4xl mx-auto relative">
                    <div className={`${expanded ? "" : "relative"} `}>
                        {visible.map((exp, idx) => (
                            <div
                                key={idx}
                                className="relative pl-8 pb-5 border-l-2 border-[#457f76] last:pb-0"
                            >
                                <div className="absolute left-[-9px] top-0 w-4 h-4 bg-[#457f76] rounded-full"></div>
                                <div className="bg-[#e2f4f1] rounded-lg p-6">
                                    <div className="text-sm text-[#457f76] font-semibold mb-2">
                                        {exp.date}
                                    </div>
                                    <h3 className="text-2xl font-bold text-gray-900 mb-1">
                                        {exp.title}
                                    </h3>
                                    <h4 className="text-lg text-gray-700 font-medium mb-3">
                                        {exp.company}
                                    </h4>
                                    <p className="text-gray-600 mb-4">
                                        {exp.description}
                                    </p>
                                    {exp.tasks.length > 0 && (
                                        <ul className="list-disc list-inside space-y-2 mb-4 text-gray-600">
                                            {exp.tasks.map((task, tidx) => (
                                                <li key={tidx}>{task}</li>
                                            ))}
                                        </ul>
                                    )}
                                    {exp.tags.length > 0 && (
                                        <div className="flex flex-wrap gap-2">
                                            {exp.tags.map((tag, tidx) => (
                                                <span
                                                    key={tidx}
                                                    className="px-3 py-1 bg-white text-[#457f76] rounded-full text-sm font-medium"
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}

                        {!expanded && (
                            <div className="absolute left-0 right-0 bottom-0 h-24 bg-gradient-to-t from-white to-transparent pointer-events-none"></div>
                        )}
                    </div>

                    <div className="mt-6 text-center">
                        <button
                            onClick={() => setExpanded((s) => !s)}
                            className="px-4 py-2 bg-white border rounded-md"
                        >
                            {expanded ? "Voir moins" : "Voir plus"}
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

// Formation Section Component
const Formation = () => {
    const formations = [
        {
            year: "2023 - Aujourd'hui",
            title: "BUT Informatique",
            school: "IUT de Lannion (22)",
        },
        {
            year: "2020 - 2023",
            title: "Baccalauréat Général",
            school: "Lycée Notre Dame Du Kreisker, Saint-Pol-de-Léon",
            specialites:
                "Spécialités : Mathématiques, Numérique et Sciences Informatiques",
        },
    ];

    return (
        <section id="formation" className="py-10 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-gray-900 mb-4">
                        Formations
                    </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {formations.map((formation, idx) => (
                        <div key={idx} className="bg-[#e2f4f1] rounded-xl p-6">
                            <div className="text-[#457f76] font-semibold mb-2">
                                {formation.year}
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">
                                {formation.title}
                            </h3>
                            <p className="text-gray-700 mb-2">
                                {formation.school}
                            </p>
                            {formation.specialites && (
                                <p className="text-sm text-gray-600">
                                    {formation.specialites}
                                </p>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

// Contact Section Component
const Contact = () => {
    return (
        <section
            id="contact"
            className="py-10 bg-gradient-to-b from-white to-[#f6fbfa]"
        >
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-gray-900 mb-4">
                        Contact
                    </h2>
                    <p className="text-lg text-gray-600">
                        Intéressé par mon profil ? N'hésitez pas à me contacter
                        !
                    </p>
                </div>
                <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-8">
                    <div className="space-y-6 mb-8">
                        <div className="flex items-center gap-4">
                            <FaEnvelope className="text-2xl" />
                            <a
                                href="mailto:quentin.uguen.rennes@gmail.com"
                                className="text-[#457f76] hover:underline"
                            >
                                quentin.uguen.rennes@gmail.com
                            </a>
                        </div>
                        <div className="flex items-center gap-4">
                            <FaPhone className="text-2xl" />
                            <a
                                href="tel:0785033195"
                                className="text-[#457f76] hover:underline"
                            >
                                07.85.03.31.95
                            </a>
                        </div>
                        <div className="flex items-center gap-4">
                            <FaMapMarkerAlt className="text-2xl" />
                            <span className="text-gray-700">
                                Plougoulm, Finistère / Perros-Guirec, Côtes
                                d'Armor
                            </span>
                        </div>
                    </div>

                    <div className="flex gap-4 justify-center">
                        <a
                            href="https://linkedin.com/in/quentin-uguen"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 px-6 py-3 bg-[#457f76] text-white rounded-lg hover:bg-[#3a6b63] transition-colors duration-200"
                        >
                            <FaLinkedin /> LinkedIn
                        </a>
                        <a
                            href="https://github.com/Quentin-Uguen"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 px-6 py-3 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors duration-200"
                        >
                            <FaGithub /> GitHub
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

// Footer Component
const Footer = () => {
    return (
        <footer className="bg-[#457f76] text-white py-8">
            <div className="container mx-auto px-6 text-center">
                <p className="mb-2">
                    &copy; 2026 Quentin Uguen. Tous droits réservés.
                </p>
            </div>
        </footer>
    );
};

const Projets = () => {
    return (
        <section
            id="projets"
            className="py-10 bg-gradient-to-b from-white to-[#f6fbfa]"
        >
            <div className="container mx-auto px-6">
                <div className="text-center mb-8">
                    <h2 className="text-4xl font-bold text-gray-900 mb-2">
                        Projets
                    </h2>
                    <p className="text-gray-600">
                        Aperçu — Cliquez sur une carte pour voir le projet en
                        détail.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-8xl mx-auto">
                    {PROJECTS.slice(0, 3).map((p) => (
                        <ProjectCard key={p.id} project={p} />
                    ))}
                </div>

                <div className="mt-6 text-center">
                    <Link
                        to="/projets"
                        className="px-6 py-2 bg-[#457f76] text-white rounded-lg"
                    >
                        Voir tous les projets
                    </Link>
                </div>
            </div>
        </section>
    );
};

// Main App Component
function MainApp() {
    return (
        <div className="font-sans antialiased">
            <Navbar />
            <Hero />
            <About />
            <Competences />
            <Experiences />
            <Projets />
            <Formation />
            <Contact />
            <Footer />

            <DownloadCVButton />
        </div>
    );
}

export default function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<MainApp />} />
                <Route
                    path="/projets"
                    element={
                        <>
                            <Navbar />
                            <ProjectList />
                        </>
                    }
                />
                <Route
                    path="/projets/:id"
                    element={
                        <>
                            <Navbar />
                            <ProjectDetail />
                        </>
                    }
                />
            </Routes>
        </Router>
    );
}
