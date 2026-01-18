import { Link } from "react-router-dom";

export const COMPETENCES_BUT = [
    "Algorithmique",
    "Programmation",
    "Conception",
    "Base de données",
    "Systèmes",
    "Gestion de projet",
];

export const PROJECTS = [
    {
        id: "sudoku",
        icon: "game",
        number: "01",
        title: "Sudoku & Résolveur",
        summary:
            "Jeu de Sudoku avec algorithme de résolution automatique et interface console.",
        description:
            "Développement d'un jeu de Sudoku complet en C avec un résolveur automatique, tests et documentation technique.",
        details: [
            "Conception de l’algorithme de backtracking et heuristiques",
            "Implémentation en langage C",
            "Rédaction d’un cahier de tests complet et génération de documentation (Doxygen)",
        ],
        tags: ["C", "Algorithmie", "Doxygen"],
        hardSkills: ["Algorithmie", "C"],
        softSkills: ["Tests", "Documentation"],
        techLogos: ["C", "Doxygen"],
        competences: ["Algorithmique", "Programmation", "Conception"],
        images: [
            {
                src: "/images/projects/sudoku/sudoku1.png",
                alt: "Sudoku Game",
            },
        ],
    },
    {
        id: "pact",
        icon: "tourisme",
        number: "02",
        title: "PACT – Plateforme de tourisme",
        summary:
            "Plateforme web de tourisme permettant aux professionnels de publier des annonces et aux utilisateurs de consulter et interagir avec les contenus.",
        description:
            "Développement d’une plateforme web de tourisme dans le cadre d’une SAÉ de BUT Informatique. Le projet visait à concevoir une application complète permettant aux professionnels de promouvoir leurs activités (restaurants, loisirs, visites…) et aux utilisateurs de consulter les annonces, publier des avis et interagir avec la plateforme via un système de comptes.",
        details: [
            "Travail en équipe de 7 étudiants avec organisation Agile et suivi via Jira",
            "Analyse des besoins et conception fonctionnelle de la plateforme",
            "Réalisation de maquettes et prototypes d’interface avec Figma",
            "Conception de la base de données avec diagrammes UML et procédures PL/pgSQL",
            "Développement du front-end en HTML, CSS et JavaScript",
            "Développement du back-end en PHP avec gestion des rôles (client / professionnel)",
            "Implémentation des fonctionnalités de gestion de comptes utilisateurs",
            "Création d’un système d’annonces pour les professionnels (création, modification, mise en ligne / hors ligne)",
            "Mise en place d’un système d’avis utilisateurs avec likes et signalements",
            "Utilisation de Git pour le travail collaboratif et Docker pour l’environnement de développement",
            "Tests fonctionnels réalisés tout au long du développement",
        ],
        tags: ["PHP", "Web", "Base de données", "Agile", "Projet de groupe"],
        hardSkills: [
            "Développement web",
            "Conception de base de données",
            "Programmation PHP",
            "Modélisation UML",
            "PL/pgSQL",
        ],
        softSkills: [
            "Travail en équipe",
            "Organisation Agile",
            "Communication",
            "Gestion de projet",
            "Analyse des besoins",
        ],
        techLogos: [
            "HTML",
            "CSS",
            "JavaScript",
            "PHP",
            "PostgreSQL",
            "Docker",
            "Git",
            "Figma",
            "Jira",
        ],
        competences: [
            "Analyse et conception d’applications",
            "Développement d’applications web",
            "Gestion de bases de données",
            "Travail collaboratif",
            "Méthodes Agiles",
        ],
        images: [
            {
                src: "/images/projects/pact/pact1.png",
                alt: "Page d’accueil de la plateforme PACT",
            },
            {
                src: "/images/projects/pact/pact2.png",
                alt: "Gestion des annonces pour les professionnels",
            },
        ],
        link: [
            {
                label: "Voir le projet Git",
                url: "https://github.com/LucasOtw/SAE3_ScoobyTeam",
            },
            {
                label: "Voir le projet Figma",
                url: "https://www.figma.com/design/3Cri5T5PzV2oJHWtjKxsca/SAE-3-4?node-id=1021-20712&t=LVA32DxZftnUGlQv-1",
            },
        ],
    },
    {
        id: "annuaire",
        icon: "folder",
        number: "03",
        title: "Annuaire Interne (Refonte)",
        summary:
            "Refonte d'un annuaire interne avec FastAPI, React et PostgreSQL.",
        description:
            "Refonte complète d'un annuaire d'entreprise : API FastAPI, front React, base PostgreSQL et dockerisation.",
        details: [
            "API REST avec FastAPI",
            "Frontend React (composants réutilisables)",
            "Conception de la base PostgreSQL et scripts de migration",
            "Containerisation pour déploiement simple",
        ],
        tags: ["FastAPI", "React", "PostgreSQL", "Docker", "Grafana"],
        hardSkills: ["FastAPI", "React", "PostgreSQL"],
        softSkills: ["Analyse", "Travail en équipe"],
        techLogos: [
            "FastAPI",
            "React",
            "PostgreSQL",
            "Docker",
            "Grafana",
            "TailwindCSS",
            "Git",
            "OpenBao",
        ],
        competences: ["Programmation", "Base de données", "Systèmes"],
        images: [
            {
                src: "/images/projects/annuaire/1.png",
                alt: "Page d'accueil annuaire",
            },
            {
                src: "/images/projects/annuaire/2.png",
                alt: "Page d'admin annuaire",
            },
            {
                src: "/images/projects/annuaire/3.png",
                alt: "Page de modification d'un enregistrement",
            },
            {
                src: "/images/projects/annuaire/5.jpg",
                alt: "Architecture du projet",
            },
        ],
    },
    {
        id: "tchatator",
        icon: "message-circle",
        number: "04",
        title: "Tchatator – API de messagerie",
        summary:
            "API de messagerie asynchrone sécurisée développée en C avec sockets.",
        description:
            "Développement d’une API réseau en langage C permettant l’échange asynchrone de messages entre clients, professionnels et administrateurs pour la plateforme TripEnArvor.",
        details: [
            "Développement d’une API réseau bas niveau en C",
            "Communication asynchrone via sockets",
            "Gestion des utilisateurs par clés d’API (clients, professionnels, administrateurs)",
            "Mise en place de mécanismes de sécurité (blocage et bannissement)",
            "Gestion robuste des erreurs et des requêtes",
        ],
        tags: ["C", "Sockets", "API", "Réseau"],
        hardSkills: ["C", "Programmation réseau", "API"],
        softSkills: ["Analyse", "Rigueur", "Autonomie"],
        techLogos: ["C"],
        competences: ["Programmation", "Systèmes", "Conception"],
        images: [],
    },
    {
        id: "portfolio",
        icon: "monitor",
        number: "05",
        title: "Portfolio Personnel",
        summary:
            "Mon portfolio web développé en React et Tailwind CSS, responsive et moderne.",
        description:
            "Création d’un portfolio personnel pour présenter mes projets et compétences. Le site est entièrement développé en React avec Tailwind CSS pour un design responsive et modulable. J’ai mis l’accent sur l’ergonomie, la navigation fluide et la présentation claire des projets et compétences.",
        details: [
            "Développement front-end en React avec composants réutilisables",
            "Utilisation de Tailwind CSS pour un design responsive et moderne",
            "Mise en avant des projets, compétences et expériences",
            "Navigation fluide et interactive avec React Router",
            "Optimisation pour les différents formats d’écran (desktop, tablette, mobile)",
            "Gestion des images et assets pour un rendu performant",
        ],
        tags: ["React", "Tailwind CSS", "Portfolio", "Responsive"],
        hardSkills: ["React", "Tailwind CSS", "HTML/CSS", "JavaScript"],
        softSkills: ["Créativité", "Organisation", "Autonomie"],
        techLogos: ["React", "Tailwind", "Git"],
        competences: [
            "Développement web",
            "Conception UI/UX",
            "Programmation",
            "Responsive Design",
        ],
        images: [],
    },
    {
        id: "teambuilding",
        icon: "users",
        number: "06",
        title: "Le Rallye des Sables – Team Building",
        summary:
            "Projet d’école : organisation d’un événement de cohésion d’équipe pour une entreprise fictive.",
        description:
            "Dans le cadre d’un projet scolaire, nous avons imaginé et planifié un Team Building intitulé 'Le Rallye des Sables' pour une entreprise fictive. L’objectif était de concevoir une expérience complète mêlant activités ludiques, cohésion d’équipe et gestion logistique, tout en respectant un planning réaliste et un budget fictif.",
        details: [
            "Conception et planification complète de l’événement (matin, midi, après-midi)",
            "Définition des activités de cohésion : course de caisses à savon, défis créatifs et compétitions par équipe",
            "Élaboration d’un planning détaillé et coordination des différentes étapes de la journée",
            "Simulation de la logistique : répartition des équipes, matériels nécessaires, sécurité et restauration",
            "Mise en place d’un système de notation fictif pour évaluer performances et créativité",
            "Présentation finale du projet avec supports visuels et justification des choix",
        ],
        tags: [
            "Team Building",
            "Organisation",
            "Gestion de projet",
            "Événementiel",
            "Projet scolaire",
        ],
        hardSkills: [
            "Planification",
            "Organisation d’événement",
            "Gestion de projet",
        ],
        softSkills: [
            "Travail en équipe",
            "Communication",
            "Créativité",
            "Rigueur",
        ],
        techLogos: [],
        competences: [
            "Gestion de projet",
            "Organisation",
            "Travail collaboratif",
            "Planification stratégique",
        ],
        images: [
            {
                src: "/images/projects/teambuilding/1.png",
                alt: "image",
            },
            {
                src: "/images/projects/teambuilding/2.png",
                alt: "image",
            },
        ],
        link: [],
    },
    {
        id: "tabaskho",
        icon: "film",
        number: "07",
        title: "Interface Web – Site de critiques cinéma",
        summary:
            "Projet de conception web centré sur l’analyse des besoins et la gestion de projet pour un site de critiques cinéma.",
        description:
            "Dans le cadre de la SAE 1.05, j’ai piloté un projet de conception web visant à créer un site de critiques cinéma. Le projet s’est concentré sur la gestion de projet, le recueil des besoins et la création d’une interface utilisateur claire et fonctionnelle. Le développement a été réalisé en HTML5 et CSS3, conformément aux contraintes techniques imposées, sans utilisation de JavaScript.",
        details: [
            "Recueil des besoins auprès du client via interviews et questionnaires",
            "Définition de l’arborescence et de la structure du site",
            "Élaboration d’une charte graphique et conception de maquettes UI sur Figma",
            "Développement des pages web en HTML5 et CSS3 en respectant les standards et la compatibilité multi-navigateurs",
            "Validation des maquettes et ajustements selon le feedback client",
            "Suivi de projet et organisation des tâches pour respecter les délais",
        ],
        tags: ["HTML5", "CSS3", "UI/UX", "Gestion de projet", "Design", "Git"],
        hardSkills: [
            "HTML5",
            "CSS3",
            "Figma",
            "Conception UI/UX",
            "Gestion de projet",
        ],
        softSkills: [
            "Communication",
            "Organisation",
            "Analyse des besoins",
            "Travail en équipe",
        ],
        techLogos: ["HTML", "CSS", "Figma", "Git"],
        competences: [
            "Conception d’interface web",
            "Analyse fonctionnelle",
            "Design UI/UX",
        ],
        images: [
            {
                src: "/images/projects/tabaskho/1.png",
                alt: "image",
            },
            {
                src: "/images/projects/tabaskho/2.png",
                alt: "image",
            },
            {
                src: "/images/projects/tabaskho/3.png",
                alt: "image",
            },
            {
                src: "/images/projects/tabaskho/4.png",
                alt: "image",
            },
        ],
        link: [
            {
                label: "Voir le code GitHub",
                url: "https://github.com/Quentin-Uguen/SAE-1.05-Interface-Web",
            },
        ],
    },
    {
        id: "cinema",
        icon: "film",
        number: "08",
        title: "SAE 2.01 – Gestion d’un cinéma",
        summary:
            "Implémentation Java de classes pour gérer un cinéma : films, acteurs et séances.",
        description:
            "Développement d’un programme Java modélisant un cinéma : création des classes Acteur, Film et Seance, gestion des associations unidirectionnelles et tests unitaires. L’interface graphique a été réalisée avec Scene Builder.",
        details: [
            "Création des classes Acteur, Film et Seance avec encapsulation complète",
            "Implémentation des associations : jouer (Film–Acteur) et programmer (Seance–Film)",
            "Gestion des méthodes d’ajout, suppression et affichage des films et acteurs",
            "Tests unitaires pour chaque classe",
            "Affichage des séances d’un film et vérification des doublons",
            "Interface graphique réalisée avec Scene Builder",
        ],
        tags: ["Java", "POO", "Algorithmique", "Tests unitaires", "JavaFX"],
        hardSkills: [
            "Java",
            "Programmation orientée objet",
            "JavaFX",
        ],
        softSkills: ["Rigueur", "Organisation", "Analyse"],
        techLogos: ["Java"],
        competences: ["Programmation", "Conception"],
        images: [],
        link: [],
    },
];
