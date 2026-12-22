/* eslint-disable react-refresh/only-export-components -- el provider y el hook viven
   juntos a propósito: son la misma API pública y separarlos obligaría a tocar cada import. */
import React, { createContext, useContext, useEffect, useState } from 'react';

const LanguageContext = createContext();

const translations = {
    es: {
        hero: {
            badge: "Ingeniero de Software Junior | Desarrollador Full Stack",
            title: "Daniel De los Ríos",
            subtitle: "Construyo aplicaciones web de punta a punta con Python, React y TypeScript, combinando arquitectura modular, pruebas automatizadas e integración de inteligencia artificial.",
            stackLabel: "Tecnologías principales",
            cta: "Ver proyectos",
            resume: "Ver CV"
        },
        nav: {
            projects: "Proyectos",
            about: "Sobre mí",
            skills: "Habilidades",
            contact: "Contacto",
            cv: "CV",
            switchTo: "English"
        },
        projects: {
            title: "Proyectos",
            featuredTitle: "Desarrollo de software",
            featuredIntro: "Proyectos que construí de punta a punta: el problema, el stack y la decisión técnica detrás de cada uno.",
            analyticsTitle: "Analítica y BI",
            analyticsIntro: "Cuadros de mando y modelos predictivos sobre datos reales.",
            archiveTitle: "Análisis y resultados de proyectos",
            archiveNote: "Ejercicios individuales sobre datasets públicos, hechos para practicar el método completo: pregunta, limpieza, modelo o tablero, y una conclusión que se pueda defender. Sin cliente y sin equipo.",
            archiveShow: "Mostrar",
            archiveHide: "Ocultar",
            labels: {
                role: "Mi rol",
                decision: "Lo que hice",
                problem: "El problema",
                complexity: "Complejidad",
                stack: "Stack",
                approach: "Enfoque",
                insight: "Insight",
                close: "Cerrar",
                page: "Página",
                previous: "Anterior",
                next: "Siguiente",
                captures: "Capturas"
            },
            viewRepo: "Ver código",
            viewDemo: "Ver demo",
            viewExamples: "Ver ejemplos",
            download: "Descargar",
            pauseRotation: "Pausar el cambio automático",
            playRotation: "Reanudar el cambio automático",
            viewDashboard: "Ver dashboard",
            viewPdf: "Descargar PDF",
            viewReport: "Ver reporte",
            showMore: "Ver más",
            showLess: "Ver menos"
        },
        about: {
            title: "Sobre mí",
            description: "Desarrollador Full Stack, ingeniero multimedia de formación. Construyo aplicaciones de punta a punta: la arquitectura, el backend y la interfaz.\n\nTrabajo con Python, FastAPI, React y TypeScript. Escribo la especificación antes del código, valido cada entrega con pruebas automatizadas y uso la IA como herramienta, no como atajo.\n\nEn Datara el reto no fue la IA: fue el sandbox donde corre el código que genera. En ANV·BAR, construir y entregar un catálogo comercial con autenticación y control de permisos. No separo lo técnico de lo visual: también me ocupo de que se entienda."
        },
        // The skill list, its groups and its levels live in src/data/skills.js:
        // a level is not language, and the ids must not change with the language.
        // Everything here is only the copy the section cannot derive.
        skills: {
            title: "Habilidades",
            lead: "Mi nivel real en cada habilidad, del 1 al 5, y el proyecto donde se puso a prueba.",
            railLabel: "Proyectos",
            minLevel: "Nivel mínimo",
            onlyHigh: "Sólo 4–5",
            idle: "Pasa el mouse por una habilidad para ver en qué proyectos vive, o por un proyecto para ver su stack completo.",
            levelLabel: (level) => `nivel ${level}/5`,
            inProjects: (count) => `${count} ${count > 1 ? 'proyectos' : 'proyecto'}:`,
            projectStack: (count) => `${count} tecnologías:`,
            noProject: "todavía sin proyecto que la respalde.",
            legend: "Cada segmento es un nivel, de 1 a 5. El círculo ◦ marca una habilidad que todavía no tiene proyecto que la respalde.",
            ariaLevel: (name, level) => `${name}, nivel ${level} de 5`,
            ariaProject: (name, count) => `${name}, ${count} tecnologías`
        },
        contact: {
            title: "Contacto",
            description: "¿Buscas un desarrollador para tu equipo o tienes un proyecto en mente? Hablemos.",
            cv: "Descargar CV",
            directTitle: "Escríbeme directo",
            availability: "Disponible para oportunidades laborales y proyectos freelance",
            helpTitle: "En qué te puedo ayudar",
            help: [
                "Desarrollo Full Stack",
                "Desarrollo e integración de APIs",
                "Integración de IA y automatización",
                "Aplicaciones orientadas a datos",
            ],
            copy: "Copiar",
            copied: "Copiado",
            channelsLabel: "Perfiles",
            channelGithubNote: "código y proyectos",
            channelLinkedinNote: "trayectoria",
            channelCvNote: "descargar",
            form: {
                title: "Mándame un mensaje",
                name: "Nombre",
                namePlaceholder: "Tu nombre",
                email: "Tu correo",
                emailPlaceholder: "tu@ejemplo.com",
                subject: "Asunto",
                subjectPlaceholder: "¿De qué quieres hablar?",
                message: "Mensaje",
                messagePlaceholder: "Cuéntame en qué estás trabajando…",
                submit: "Enviar mensaje",
                sending: "Enviando…",
                successTitle: "¡Mensaje enviado!",
                successBody: "Me llegó tu mensaje. Te voy a responder a {email}. Gracias por escribir.",
                errorTitle: "No se pudo enviar",
                errorBody: "Algo falló del otro lado. Prueba de nuevo, o escríbeme directo a",
                required: "Este campo es obligatorio.",
                invalidEmail: "Escribe un correo válido.",
                shortMessage: "Cuéntame un poco más (mínimo 10 caracteres).",
                captchaRequired: "Confirma el captcha para enviar."
            }
        },
        seo: {
            title: "Daniel De los Ríos | Desarrollador Full Stack",
            description: "Desarrollador Full Stack en Barranquilla, Colombia. Python, FastAPI, React, TypeScript e integración de IA. Conoce mis proyectos y experiencia técnica."
        },
        footer: {
            rights: "Todos los derechos reservados."
        }
    },
    en: {
        hero: {
            badge: "Junior Software Engineer | Full Stack Developer",
            title: "Daniel De los Ríos",
            subtitle: "I build end-to-end web applications with Python, React and TypeScript, combining modular architecture, automated testing and artificial intelligence integration.",
            stackLabel: "Core technologies",
            cta: "View projects",
            resume: "View CV"
        },
        nav: {
            projects: "Projects",
            about: "About",
            skills: "Skills",
            contact: "Contact",
            cv: "CV",
            switchTo: "Español"
        },
        projects: {
            title: "Projects",
            featuredTitle: "Software Development",
            featuredIntro: "Projects I built end to end: the problem, the stack, and the technical decision behind each one.",
            analyticsTitle: "Analytics & BI",
            analyticsIntro: "Dashboards and predictive models on real data.",
            archiveTitle: "Project analysis and results",
            archiveNote: "Individual exercises on public datasets, built to practise the whole method: question, cleaning, model or dashboard, and a conclusion that can be defended. No client and no team.",
            archiveShow: "Show",
            archiveHide: "Hide",
            labels: {
                role: "My role",
                decision: "What I did",
                problem: "The problem",
                complexity: "Complexity",
                stack: "Stack",
                approach: "Approach",
                insight: "Insight",
                close: "Close",
                page: "Page",
                previous: "Previous",
                next: "Next",
                captures: "Screenshots"
            },
            viewRepo: "View code",
            viewDemo: "View demo",
            viewExamples: "View examples",
            download: "Download",
            pauseRotation: "Pause automatic switching",
            playRotation: "Resume automatic switching",
            viewDashboard: "View dashboard",
            viewPdf: "Download PDF",
            viewReport: "View report",
            showMore: "Show more",
            showLess: "Show less"
        },
        about: {
            title: "About",
            description: "Full Stack developer, multimedia engineer by training. I build applications end to end: the architecture, the backend and the interface.\n\nI work with Python, FastAPI, React and TypeScript. I write the specification before the code, validate every delivery with automated tests, and use AI as a tool, not a shortcut.\n\nAt Datara the challenge wasn't the AI: it was the sandbox where the code it generates runs. At ANV·BAR, building and shipping a commercial catalogue with authentication and permission control. I don't separate the technical from the visual: I also make sure it's understandable."
        },
        // See the Spanish branch: the skill data lives in src/data/skills.js.
        skills: {
            title: "Skills",
            lead: "My real level in each skill, 1 to 5, and the project where it was tested.",
            railLabel: "Projects",
            minLevel: "Minimum level",
            onlyHigh: "Only 4–5",
            idle: "Hover a skill to see which projects it lives in, or a project to see its whole stack.",
            levelLabel: (level) => `level ${level}/5`,
            inProjects: (count) => `${count} ${count > 1 ? 'projects' : 'project'}:`,
            projectStack: (count) => `${count} technologies:`,
            noProject: "no project backs it yet.",
            legend: "Each segment is one level, 1 to 5. The ◦ mark flags a skill no project backs yet.",
            ariaLevel: (name, level) => `${name}, level ${level} of 5`,
            ariaProject: (name, count) => `${name}, ${count} technologies`
        },
        contact: {
            title: "Get in touch",
            description: "Looking for a developer for your team, or have a project in mind? Let's talk.",
            cv: "Download CV",
            directTitle: "Write me directly",
            availability: "Open to job opportunities and freelance projects",
            helpTitle: "What I can help with",
            help: [
                "Full Stack Development",
                "API Development & Integration",
                "AI Integration & Automation",
                "Data-Driven Applications",
            ],
            copy: "Copy",
            copied: "Copied",
            channelsLabel: "Profiles",
            channelGithubNote: "code and projects",
            channelLinkedinNote: "background",
            channelCvNote: "download",
            form: {
                title: "Send me a message",
                name: "Name",
                namePlaceholder: "Your name",
                email: "Your email",
                emailPlaceholder: "you@example.com",
                subject: "Subject",
                subjectPlaceholder: "What is this about?",
                message: "Message",
                messagePlaceholder: "Tell me what you are working on…",
                submit: "Send message",
                sending: "Sending…",
                successTitle: "Message sent!",
                successBody: "Your message reached me. I will reply to {email}. Thanks for writing.",
                errorTitle: "Could not send it",
                errorBody: "Something failed on the other end. Try again, or write me directly at",
                required: "This field is required.",
                invalidEmail: "Enter a valid email address.",
                shortMessage: "Tell me a bit more (at least 10 characters).",
                captchaRequired: "Complete the captcha to send."
            }
        },
        seo: {
            title: "Daniel De los Ríos | Full Stack Developer",
            description: "Full Stack Developer based in Barranquilla, Colombia. Python, FastAPI, React, TypeScript and AI integration. Explore my projects and technical experience."
        },
        footer: {
            rights: "All rights reserved."
        }
    }
};

export const LanguageProvider = ({ children, initialLanguage = 'es' }) => {
    const [language, setLanguage] = useState(initialLanguage);

    const t = translations[language];

    // El atributo lang del <html> sigue al idioma activo: sin esto, todo el sitio
    // queda declarado como español para lectores de pantalla y traductores.
    /* El documento es único y el sitio es bilingüe: `lang` cambia el árbol de textos, pero las
       meta etiquetas viven en el HTML y sólo se pueden refrescar desde acá. Google indexa el
       título estático en español; esto se ocupa de que la pestaña y la tarjeta compartida
       acompañen el idioma elegido. Los atributos se actualizan en sitio, sin recrear nodos: si
       no existen se deja el del HTML en vez de inventar uno nuevo. */
    useEffect(() => {
        const { title, description } = t.seo;
        document.documentElement.lang = language;
        document.title = title;

        const update = (attribute, key, value) => {
            const element = document.head.querySelector(`meta[${attribute}="${key}"]`);
            if (element) element.setAttribute('content', value);
        };

        update('name', 'description', description);
        update('property', 'og:title', title);
        update('property', 'og:description', description);
        update('name', 'twitter:title', title);
        update('name', 'twitter:description', description);
    }, [language, t]);

    const toggleLanguage = () => {
        setLanguage((prev) => (prev === 'es' ? 'en' : 'es'));
    };

    return (
        <LanguageContext.Provider value={{ language, t, toggleLanguage }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => useContext(LanguageContext);
