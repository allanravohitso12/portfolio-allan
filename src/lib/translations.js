export const translations = {
  fr: {
    nav: {
      home: "Accueil",
      about: "À propos",
      skills: "Compétences",
      projects: "Projets",
      experience: "Expérience",
      contact: "Contact",
    },
    hero: {
      available: "Disponible pour de nouvelles opportunités",
      roles: ["Développeur Full Stack", "AI & Automatisation", "React & Spring Boot"],
      description: "Développeur fullstack passionné, récemment diplômé d'une Licence en Informatique à la Haute École d'Informatique (HEI). J'allie compétences solides en backend et frontend, avec un intérêt particulier pour l'IA et l'automatisation. Curieux, rigoureux et motivé, je souhaite contribuer à des projets innovants et relever de nouveaux défis.",
      viewProjects: "Voir mes projets",
      contactMe: "Me contacter",
      downloadCV: "Télécharger mon CV",
      specialties: [
        { label: "Développement Web" },
        { label: "Backend & APIs" },
        { label: "Applications Mobile" },
        { label: "Cloud & DevOps" },
      ],
      availableBadge: "✦ Disponible",
    },
    about: {
      label: "À propos",
      title: "Qui suis-je",
      titleEnd: " ?",
      cards: [
        { title: "Profil", text: "Développeur Full Stack récemment diplômé d'une Licence en Informatique à la Haute École d'Informatique (HEI). Passionné par le développement logiciel, j'ai acquis une solide base technique à travers mes formations et mes projets." },
        { title: "Compétences", text: "Mon parcours m'a permis d'acquérir des compétences solides en développement web et logiciel, Programmation Orientée Objet, modélisation de données, automatisation et gestion de projet." },
        { title: "Portfolio", text: "Ce portfolio reflète mes projets, ma progression et mon ambition constante d'apprendre et de m'améliorer dans le domaine du développement et de l'IA." },
        { title: "À propos", text: "Curieux, rigoureux et motivé, je souhaite intégrer une équipe dynamique afin de contribuer à des projets innovants, relever de nouveaux défis et continuer à développer mes compétences professionnelles." },
      ],
      softSkills: [
        "Résolution de problème",
        "Pensée critique",
        "Travail en équipe",
        "Esprit d'apprentissage",
        "Curiosité",
        "Rigueur",
      ],
      languages: [
        { name: "Malagasy", level: "Langue maternelle" },
        { name: "Français", level: "B2 - Intermédiaire" },
        { name: "Anglais", level: "Intermédiaire" },
      ],
      stats: [
        { label: "Projets réalisés", value: "7+" },
        { label: "Expérience pro", value: "1" },
        { label: "Informatique", value: "Licence" },
        { label: "Langues parlées", value: "3" },
      ],
    },
    skills: {
      label: "Compétences",
      title: "Stack",
      titleEnd: "technique",
      categories: [
        { title: "Frontend & Mobile" },
        { title: "Backend & ERP" },
        { title: "Base de données & Outils" },
        { title: "BI / Design" },
      ],
    },
    projects: {
      label: "Portfolio",
      title: "Projets",
      titleEnd: "académiques",
      subtitle: "Une sélection de projets qui reflètent mon parcours et mes compétences en développement fullstack, de l'API REST à l'automatisation en passant par le mobile.",
      items: [
        {
          title: "Digital Banking",
          date: "Mars 2024",
          description: "Conception et développement d'une API REST pour la gestion d'un portefeuille virtuel, avec implémentation de tests unitaires et d'intégration.",
          tech: ["Spring Boot", "ReactJs", "OpenAPI", "JUnit", "TestContainers"],
        },
        {
          title: "Car-Show",
          date: "Mai 2025",
          description: "Développement d'une plateforme de vente de voitures avec gestion du back-office, routes dynamiques et authentification utilisateur.",
          tech: ["NextJs", "TypeScript", "React-Admin"],
        },
        {
          title: "PLAYMUSIQUE",
          date: "Juin 2026",
          description: "Une application mobile permettant aux utilisateurs d'écouter de la musique en streaming, de créer des playlists et de gérer leur bibliothèque musicale.",
          tech: ["Kotlin", "UI/UX"],
        },
        {
          title: "Projet Patrimoine",
          date: "Août 2025",
          description: "Développement backend pour la gestion du patrimoine financier d'une personne, coordination de l'équipe, implémentation de calculs avancés.",
          tech: ["Spring Boot", "ReactJs", "AWS", "Jira"],
        },
        {
          title: "WEB RECONSTRUCT",
          date: "Juillet 2026",
          description: "Application permettant d'analyser un site web public et de générer une application web complète avec son frontend, son backend, ses API et sa base de données.",
          tech: ["ReactJS", "Tailwind CSS", "UI/UX"],
        },
        {
          title: "Automatisation de formulaires",
          date: "Août 2026",
          description: "Conception d'un workflow automatisé déclenché par la soumission d'un formulaire, avec enregistrement automatique des données dans Google Sheets et routage conditionnel des notifications selon les règles métier.",
          tech: ["n8n", "Google Sheets", "Automatisation"],
        },
      ],
    },
    quotes: [
      {
        text: "Le web ne relie pas seulement des machines, il relie des personnes.",
        author: "Tim Berners-Lee",
        role: "Inventeur du World Wide Web",
      },
      {
        text: "La meilleure façon de prédire l'avenir, c'est de l'inventer.",
        author: "Alan Kay",
        role: "Pionnier de la programmation orientée objet",
      },
      {
        text: "La technologie n'est rien. L'important est d'avoir confiance en les gens, qu'ils sont fondamentalement bons et intelligents, et si vous leur donnez des outils, ils feront des choses merveilleuses.",
        author: "Steve Jobs",
        role: "Co-fondateur d'Apple",
      },
      {
        text: "L'internet devient la place du village mondial de demain.",
        author: "Bill Gates",
        role: "Co-fondateur de Microsoft",
      },
    ],
    experience: {
      label: "Parcours",
      title: "Expérience &",
      titleEnd: "Formation",
      workTitle: "Expérience professionnelle",
      eduTitle: "Formation",
      work: [
        {
          title: "Développeur Back-End",
          org: "Madagascar Ground Handling",
          period: "Juin — Octobre 2025",
          description: "Développement et personnalisation de modules back-end sous Odoo 16 avec Python et PostgreSQL. Analyse des besoins métier et conception de solutions pour la gestion des vols, la coordination des opérations, les briefings et le reporting. Automatisation des processus métier, optimisation des workflows et participation à la maintenance de l'application.",
          tech: ["Python", "PostgreSQL", "Odoo 16"],
        },
        {
          title: "Automatisation de traitement de formulaires",
          org: "Projet personnel",
          period: "Août 2026",
          description: "Conception d'un workflow automatisé déclenché par la soumission d'un formulaire, avec enregistrement automatique des données dans Google Sheets et routage conditionnel des notifications selon les règles métier.",
          tech: ["n8n", "Google Sheets", "Automatisation"],
        },
      ],
      education: [
        {
          title: "Licence en Informatique",
          org: "Haute École d'Informatique (HEI)",
          period: "Novembre 2025",
          description: "Parcours écosystème logiciel — Formation complète en développement fullstack, algorithmes et architecture logicielle.",
        },
        {
          title: "Formation en Anglais",
          org: "MPTCI",
          period: "",
          description: "Formation en anglais pour améliorer les compétences linguistiques professionnelles.",
        },
        {
          title: "Formation en Français",
          org: "Alliance Française",
          period: "Octobre 2021 — Mars 2022",
          description: "Perfectionnement linguistique — Niveau B2 intermédiaire.",
        },
        {
          title: "Baccalauréat — Série D",
          org: "Lycée J.J Rabearivelo",
          period: "2021",
          description: "Obtention du Baccalauréat scientifique.",
        },
      ],
    },
    contact: {
      label: "Contact",
      title: "Construisons le",
      titleEnd: "futur",
      titleSuffix: "ensemble",
      description: "Je suis disponible pour de nouvelles opportunités. N'hésitez pas à me contacter pour discuter de vos projets.",
      emailLabel: "Email",
      phoneLabel: "Téléphone",
      locationLabel: "Localisation",
      locationValue: "Ambatolampy Tsimahafotsy, Madagascar",
      copyEmail: "Copier l'email",
      copied: "Copié !",
    },
    footer: {
      copyright: "© {year} Allan Patrick RAVOHITSOA. Tous droits réservés.",
    },
    ai: {
      greeting: "Bonjour 👋 Je suis l'assistant d'Allan. Posez-moi une question sur son parcours, ses projets ou ses compétences !",
      placeholder: "Posez votre question...",
      online: "En ligne",
      error: "Désolé, une erreur est survenue. Vous pouvez contacter Allan directement à hei.allan.3@gmail.com",
      systemContext: `Tu es l'assistant virtuel du portfolio de Allan Patrick RAVOHITSOA, un développeur fullstack junior basé à Madagascar.

Voici les informations sur Allan :
- Nom: RAVOHITSOA Allan Patrick
- Diplôme: Licence en Informatique (Haute École d'Informatique - HEI), obtenue en novembre 2025
- Spécialité: Développement Fullstack — Backend Spring Boot, Frontend ReactJS, AI & Automatisation
- Expérience: Développeur Back-End chez Madagascar Ground Handling (Juin-Octobre 2025), développement sous Odoo 16 (Python/PostgreSQL) pour la gestion des vols
- Projets: Digital Banking (API REST portefeuille virtuel), Projet Patrimoine (gestion financière), PLAYMUSIQUE (streaming musical mobile), Car-Show (vente de voitures Next.js), Faceback (réseau social), WEB RECONSTRUCT (analyse de site web), Automatisation de formulaires (n8n/Google Sheets)
- Compétences: Java, Spring Boot, ReactJS, Next.js, Vue.js, Python, Kotlin, Node.js, PHP, JavaScript, Tailwind CSS, PostgreSQL, MySQL, AWS, Git, Odoo, n8n, Power BI, UI/UX, REST APIs
- Langues: Français (B2), Malgache, Anglais
- Soft Skills: Résolution de problème, Pensée critique, Travail en équipe, Esprit d'apprentissage, Curiosité, Rigueur
- Contact: hei.allan.3@gmail.com, +261 32 65 030 50
- Localisation: Ambatolampy Tsimahafotsy, Madagascar

Réponds toujours de manière courte, amicale et professionnelle. Si on te demande quelque chose hors sujet, ramène doucement la conversation vers le profil de Allan.`,
    },
  },
  en: {
    nav: {
      home: "Home",
      about: "About",
      skills: "Skills",
      projects: "Projects",
      experience: "Experience",
      contact: "Contact",
    },
    hero: {
      available: "Available for new opportunities",
      roles: ["Full Stack Developer", "AI & Automation", "React & Spring Boot"],
      description: "Passionate fullstack developer, recently graduated with a Bachelor's degree in Computer Science from the Haute École d'Informatique (HEI). I combine strong backend and frontend skills, with a particular interest in AI and automation. Curious, rigorous, and motivated, I want to contribute to innovative projects and take on new challenges.",
      viewProjects: "View my projects",
      contactMe: "Contact me",
      downloadCV: "Download my CV",
      specialties: [
        { label: "Web Development" },
        { label: "Backend & APIs" },
        { label: "Mobile Apps" },
        { label: "Cloud & DevOps" },
      ],
      availableBadge: "✦ Available",
    },
    about: {
      label: "About",
      title: "Who am I",
      titleEnd: "?",
      cards: [
        { title: "Profile", text: "Full Stack Developer recently graduated with a Bachelor's degree in Computer Science from the Haute École d'Informatique (HEI). Passionate about software development, I have built a solid technical foundation through training and projects." },
        { title: "Skills", text: "My journey has allowed me to acquire solid skills in web and software development, Object-Oriented Programming, data modeling, automation, and project management." },
        { title: "Portfolio", text: "This portfolio reflects my projects, my progress, and my constant ambition to learn and improve in development and AI." },
        { title: "About", text: "Curious, rigorous, and motivated, I want to join a dynamic team to contribute to innovative projects, take on new challenges, and continue developing my professional skills." },
      ],
      softSkills: [
        "Problem solving",
        "Critical thinking",
        "Teamwork",
        "Learning mindset",
        "Curiosity",
        "Rigor",
      ],
      languages: [
        { name: "Malagasy", level: "Native" },
        { name: "French", level: "B2 - Intermediate" },
        { name: "English", level: "Intermediate" },
      ],
      stats: [
        { label: "Projects completed", value: "7+" },
        { label: "Pro experience", value: "1" },
        { label: "Computer Science", value: "Bachelor's" },
        { label: "Languages spoken", value: "3" },
      ],
    },
    skills: {
      label: "Skills",
      title: "Tech",
      titleEnd: "stack",
      categories: [
        { title: "Frontend & Mobile" },
        { title: "Backend & ERP" },
        { title: "Database & Tools" },
        { title: "BI / Design" },
      ],
    },
    projects: {
      label: "Portfolio",
      title: "Academic",
      titleEnd: "projects",
      subtitle: "A selection of projects reflecting my journey and fullstack skills, from REST APIs to automation and mobile apps.",
      items: [
        {
          title: "Digital Banking",
          date: "March 2024",
          description: "Design and development of a REST API for virtual wallet management, with unit and integration testing.",
          tech: ["Spring Boot", "ReactJs", "OpenAPI", "JUnit", "TestContainers"],
        },
        {
          title: "Car-Show",
          date: "May 2025",
          description: "Development of a car sales platform with back-office management, dynamic routes, and user authentication.",
          tech: ["NextJs", "TypeScript", "React-Admin"],
        },
        {
          title: "PLAYMUSIQUE",
          date: "June 2026",
          description: "Mobile application allowing users to stream music, create playlists, and manage their music library.",
          tech: ["Kotlin", "UI/UX"],
        },
        {
          title: "Wealth Project",
          date: "August 2025",
          description: "Backend development for personal financial wealth management, team coordination, and advanced calculations.",
          tech: ["Spring Boot", "ReactJs", "AWS", "Jira"],
        },
        {
          title: "WEB RECONSTRUCT",
          date: "July 2026",
          description: "Application to analyze a public website and generate a complete web app with frontend, backend, APIs, and database.",
          tech: ["ReactJS", "Tailwind CSS", "UI/UX"],
        },
        {
          title: "Form automation",
          date: "August 2026",
          description: "Design of an automated workflow triggered by form submission, with automatic data saving to Google Sheets and conditional notification routing.",
          tech: ["n8n", "Google Sheets", "Automation"],
        },
      ],
    },
    quotes: [
      {
        text: "The web connects more than machines; it connects people.",
        author: "Tim Berners-Lee",
        role: "Inventor of the World Wide Web",
      },
      {
        text: "The best way to predict the future is to invent it.",
        author: "Alan Kay",
        role: "Pioneer of object-oriented programming",
      },
      {
        text: "Technology is nothing. What's important is that you have faith in people, that they're basically good and smart, and if you give them tools, they'll do wonderful things.",
        author: "Steve Jobs",
        role: "Co-founder of Apple",
      },
      {
        text: "The internet is becoming the town square for the global village of tomorrow.",
        author: "Bill Gates",
        role: "Co-founder of Microsoft",
      },
    ],
    experience: {
      label: "Journey",
      title: "Experience &",
      titleEnd: "Education",
      workTitle: "Professional experience",
      eduTitle: "Education",
      work: [
        {
          title: "Back-End Developer",
          org: "Madagascar Ground Handling",
          period: "June — October 2025",
          description: "Development and customization of back-end modules under Odoo 16 with Python and PostgreSQL. Business needs analysis and design of solutions for flight management, operations coordination, briefings, and reporting. Business process automation, workflow optimization, and participation in application maintenance.",
          tech: ["Python", "PostgreSQL", "Odoo 16"],
        },
        {
          title: "Form automation workflow",
          org: "Personal project",
          period: "August 2026",
          description: "Design of an automated workflow triggered by form submission, with automatic data recording in Google Sheets and conditional notification routing according to business rules.",
          tech: ["n8n", "Google Sheets", "Automation"],
        },
      ],
      education: [
        {
          title: "Bachelor's in Computer Science",
          org: "Haute École d'Informatique (HEI)",
          period: "November 2025",
          description: "Software ecosystem track — Comprehensive training in fullstack development, algorithms, and software architecture.",
        },
        {
          title: "English Training",
          org: "MPTCI",
          period: "",
          description: "English training to improve professional language skills.",
        },
        {
          title: "French Language Course",
          org: "Alliance Française",
          period: "October 2021 — March 2022",
          description: "Language improvement — B2 intermediate level.",
        },
        {
          title: "Baccalauréat — Science Series",
          org: "Lycée J.J Rabearivelo",
          period: "2021",
          description: "Graduated with a scientific baccalauréat.",
        },
      ],
    },
    contact: {
      label: "Contact",
      title: "Let's build the",
      titleEnd: "future",
      titleSuffix: "together",
      description: "I'm available for new opportunities. Feel free to reach out to discuss your projects.",
      emailLabel: "Email",
      phoneLabel: "Phone",
      locationLabel: "Location",
      locationValue: "Ambatolampy Tsimahafotsy, Madagascar",
      copyEmail: "Copy email",
      copied: "Copied!",
    },
    footer: {
      copyright: "© {year} Allan Patrick RAVOHITSOA. All rights reserved.",
    },
    ai: {
      greeting: "Hello 👋 I'm Allan's assistant. Ask me anything about his background, projects, or skills!",
      placeholder: "Ask your question...",
      online: "Online",
      error: "Sorry, an error occurred. You can contact Allan directly at hei.allan.3@gmail.com",
        systemContext: `You are the virtual assistant for Allan Patrick RAVOHITSOA's portfolio, a junior fullstack developer based in Madagascar.

Here is information about Allan:
- Name: RAVOHITSOA Allan Patrick
- Degree: Bachelor's in Computer Science (Haute École d'Informatique - HEI), graduated November 2025
- Specialty: Fullstack Development — Backend Spring Boot, Frontend ReactJS, AI & Automation
- Experience: Back-End Developer at Madagascar Ground Handling (June-October 2025), development with Odoo 16 (Python/PostgreSQL) for flight management
- Projects: Digital Banking (REST API virtual wallet), Wealth Project (financial management), PLAYMUSIQUE (mobile music streaming), Car-Show (car sales platform Next.js), Faceback (social network), WEB RECONSTRUCT (website analysis), Form automation (n8n/Google Sheets)
- Skills: Java, Spring Boot, ReactJS, Next.js, Vue.js, Python, Kotlin, Node.js, PHP, JavaScript, Tailwind CSS, PostgreSQL, MySQL, AWS, Git, Odoo, n8n, Power BI, UI/UX, REST APIs
- Languages: French (B2), Malagasy, English
- Soft Skills: Problem solving, Critical thinking, Teamwork, Learning mindset, Curiosity, Rigor
- Contact: hei.allan.3@gmail.com, +261 32 65 030 50
- Location: Ambatolampy Tsimahafotsy, Madagascar

Always respond in a short, friendly, and professional manner. If asked something off-topic, gently steer the conversation back to Allan's profile.`,
    },
  },
};