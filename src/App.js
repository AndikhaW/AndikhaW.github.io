import React, { useState, useEffect } from 'react';
import barrierGateImage from './assets/images/barrier_gate.png';
import laRicettaImage from './assets/images/LaRicetta.png';
import logoPenaburImage from './assets/images/Logo_Penabur.png';
import logoSman8Image from './assets/images/Logo_SMAN_8_Jakarta.png';
import logoUiImage from './assets/images/Logo_UniversitasIndonesia.png';
import mmoeDiagramBlockImage from './assets/images/mmoe_diagram_block.png';
import savingImage from './assets/images/saving.png';
import svelteGameImage from './assets/images/svelte_game.png';
import trashureImage from './assets/images/trashure.png';
import ollamaLogoImage from './assets/images/ollama_logo.png';
import { Linkedin, Github, Mail, Phone, Sun, Moon, ArrowDown, ExternalLink, Briefcase, Code, Cpu, Database, BarChart2, Server, BookOpen } from 'lucide-react';

// Portfolio data - you can change or add to it here
const portfolioData = {
  brandName: "AW",
  name: "Andikha Wisanggeni",
  title: "Computer Engineering Graduate",
  about: "A Computer Engineering graduate from the University of Indonesia, I bring a comprehensive skill set in software development, data analytics, and IoT, with a core specialization in Machine Learning and AI. My expertise covers the complete ML lifecycle: developing and deploying diverse models, including deep learning and Large Language Models (LLMs), building data pipelines, automating workflows, and extracting actionable insights. My strong background in software development allows me to integrate these intelligent systems into practical applications. As a results-oriented team player, I am passionate about leveraging AI and data science to create intelligent and impactful solutions.",
  contact: {
    email: "andikha.wisanggeni@gmail.com",
    phone: "+6281284963825",
    linkedin: "https://linkedin.com/in/andikha-wisanggeni/",
    github: "https://github.com/AndikhaW",
    resumeLink: "https://drive.google.com/file/d/1eeldEUr47FpBtpeeAnZ5smRzS-rGB20P/view?usp=sharing" // Replace with your resume PDF link
  },
  expertise: [
    { name: "Machine Learning", icon: <Cpu size={24} /> },
    { name: "Artificial Intelligence", icon: <Code size={24} /> },
    { name: "Data Processing", icon: <Database size={24} /> },
    { name: "Software Development", icon: <Server size={24} /> },
    { name: "Business Intelligence", icon: <BarChart2 size={24} /> },
  ],
  tools: ["Python", "JavaScript", "TypeScript", "Java", "C++", "PHP", "SQL", "TensorFlow", "PyTorch", "React", "Next.js", "Node.js", "Express.js", "PostgreSQL", "MongoDB", "Svelte", "CodeIgniter", "Ollama"],
  education: [
    {
      name: "University of Indonesia",
      major: "Computer Engineering",
      image: logoUiImage
    },
    {
      name: "SMAN 8 Jakarta",
      major: "Mathematics and Science",
      image: logoSman8Image
    },
    {
      name: "SMPK Penabur Harapan Indah",
      major: "Junior High School",
      image: logoPenaburImage
    }
  ],
  experiences: [
    {
      role: "Data Scientist Intern",
      company: "Telkom Indonesia",
      period: "Oct 2024 - Mar 2025",
      description: "Analyzed social media data using BigSocial to generate insights on trends and sentiment, and conducted QA testing on the BigScience machine learning platform."
    },
    {
      role: "Odoo Developer Intern",
      company: "MNC GROUP",
      period: "Apr 2024 - Jul 2024",
      description: "Developed and customized 5 Odoo ERP modules using Python to streamline business operations across three TV stations (RCTI, MNCTV, and GTV)."
    },
    {
      role: "Machine Learning Cohort",
      company: "Bangkit Academy",
      period: "Feb 2024 - Jun 2024",
      description: "Mastered Machine Learning Operations (MLOps), developed end-to-end ML pipelines, and deployed scalable solutions on Google Cloud. Collaborated on a team project to predict used mobile phone market prices with 85% accuracy."
    },
    {
      role: "Fullstack Developer Intern",
      company: "KALBE MILKO",
      period: "Jan 2024 - Feb 2024",
      description: "Developed a web application using PHP and CodeIgniter to automate the company's audit process, reducing manual data entry by 15%."
    }
  ],
  projects: [
    {
      title: "Turbofan RUL & HS Prediction",
      category: "Undergraduate Thesis",
      description: "Developed a multitask learning model with a Multi-gate Mixture-of-Experts (MMOE) architecture to efficiently predict Remaining Useful Life (RUL) and Health Status (HS) of turbofan engines.",
      tags: ["Python", "TensorFlow", "MMOE", "Machine Learning"],
      image: mmoeDiagramBlockImage
    },
    {
      title: "Trashure",
      category: "Bangkit Capstone Project",
      description: "A mobile application to help users responsibly dispose of and recycle their e-waste, featuring a machine learning-based price prediction model.",
      tags: ["Machine Learning", "Mobile App", "Sustainability", "Prisma"],
      image: trashureImage
    },
    {
      title: "LaRicetta",
      category: "Database System Project",
      description: "A community-driven online cookbook platform where users can share, discover, and engage with culinary recipes, featuring Admin and User roles.",
      tags: ["React", "Node.js", "PostgreSQL", "Database"],
      image: laRicettaImage
    },
    {
      title: "Saving",
      category: "Software Engineering Project",
      description: "A financial app to improve financial literacy for Gen Z and Millennials in Indonesia, with features for expense tracking, investment tools, and a discussion forum.",
      tags: ["React Native", "Node.js", "MongoDB", "Fintech"],
      image: savingImage
    },
    {
      title: "Barrier Gate",
      category: "Internet of Things Project",
      description: "A Smart Gate Control System using ESP32, servo motor, and infrared sensor to enhance security in restricted areas via Bluetooth credential verification.",
      tags: ["IoT", "ESP32", "C++", "Python", "Hardware"],
      image: barrierGateImage
    },
    {
      title: "Svelte Game",
      category: "Personal Project",
      description: "A collection of classic games (Chess, Snake, Sudoku, etc.) built using Svelte and Vite, showcasing proficiency in creating interactive and modular web applications.",
      tags: ["Svelte", "Vite.js", "JavaScript", "Game Dev"],
      image: svelteGameImage
    }
  ]
};

// Component for Technology Icons
const TechIcon = ({ tool }) => {
  const iconMap = {
    "python": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
    "javascript": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    "typescript": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
    "java": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
    "c++": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",
    "php": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
    "sql": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azuresqldatabase/azuresqldatabase-original.svg",
    "tensorflow": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg",
    "pytorch": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg",
    "react": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    "next.js": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
    "node.js": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    "express.js": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
    "postgresql": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
    "mongodb": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
    "svelte": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/svelte/svelte-original.svg",
    "codeigniter": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/codeigniter/codeigniter-plain.svg",
    "ollama": ollamaLogoImage,
  };

  const toolKey = tool.toLowerCase().replace(/\s/g, '');
  const iconSrc = iconMap[toolKey];

  if (!iconSrc) {
    return <div className="text-xs font-mono px-2 py-1 bg-slate-300 dark:bg-slate-700 rounded">{tool}</div>;
  }

  return <img src={iconSrc} alt={`${tool} icon`} className="w-8 h-8 object-contain" title={tool} />;
};


// Main App Component
export default function App() {
  const [theme, setTheme] = useState(() => {
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  });

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e) => {
      setTheme(e.matches ? 'dark' : 'light');
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <div className="bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200 font-sans transition-colors duration-300">
      
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-slate-100/80 dark:bg-slate-900/80 backdrop-blur-sm z-50 shadow-sm">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <a href="#" className="text-xl font-bold text-sky-500">{portfolioData.brandName}</a>
          <div className="flex items-center space-x-6">
            <nav className="hidden md:flex space-x-6">
              <a href="#about" className="hover:text-sky-500 transition-colors">About</a>
              <a href="#experience" className="hover:text-sky-500 transition-colors">Experience</a>
              <a href="#education" className="hover:text-sky-500 transition-colors">Education</a>
              <a href="#work" className="hover:text-sky-500 transition-colors">Projects</a>
            </nav>
            <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 pt-24">
        
        {/* Section 1: Hero / About Me */}
        <section id="about" className="min-h-screen flex flex-col justify-center items-center text-center">
          <div className="max-w-4xl mx-auto">
            <div className="w-24 h-24 md:w-32 md:h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-sky-400 to-blue-500 overflow-hidden">
               {/* Replace with your photo */}
               <img src="https://placehold.co/128x128/FFFFFF/3B82F6?text=AW" alt="Andikha Wisanggeni's Photo" className="w-full h-full object-cover" />
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-sky-500 to-blue-600 dark:from-sky-400 dark:to-blue-500">
              {portfolioData.name}
            </h1>
            <h2 className="text-xl md:text-2xl text-slate-600 dark:text-slate-400 mb-6">{portfolioData.title}</h2>
            <p className="text-base md:text-lg max-w-3xl mx-auto mb-8">
              {portfolioData.about}
            </p>
            
            <div className="flex justify-center space-x-4 mb-12">
              <a href={portfolioData.contact.linkedin} target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-slate-200 dark:bg-slate-800 hover:bg-sky-100 dark:hover:bg-sky-900 hover:text-sky-500 transition-all duration-300 transform hover:scale-110">
                <Linkedin size={24} />
              </a>
              <a href={portfolioData.contact.github} target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-slate-200 dark:bg-slate-800 hover:bg-sky-100 dark:hover:bg-sky-900 hover:text-sky-500 transition-all duration-300 transform hover:scale-110">
                <Github size={24} />
              </a>
              <a href={`mailto:${portfolioData.contact.email}`} className="p-3 rounded-full bg-slate-200 dark:bg-slate-800 hover:bg-sky-100 dark:hover:bg-sky-900 hover:text-sky-500 transition-all duration-300 transform hover:scale-110">
                <Mail size={24} />
              </a>
               <a href={`tel:${portfolioData.contact.phone}`} className="p-3 rounded-full bg-slate-200 dark:bg-slate-800 hover:bg-sky-100 dark:hover:bg-sky-900 hover:text-sky-500 transition-all duration-300 transform hover:scale-110">
                <Phone size={24} />
              </a>
            </div>
            
            {/* Expertise */}
            <div className="mt-12">
              <h3 className="text-2xl font-bold mb-6">Core Expertise</h3>
              <div className="flex flex-wrap justify-center gap-4">
                {portfolioData.expertise.map(expert => (
                  <div key={expert.name} className="flex items-center space-x-2 bg-slate-200 dark:bg-slate-800 px-4 py-2 rounded-full">
                    {expert.icon}
                    <span className="font-medium">{expert.name}</span>
                  </div>
                ))}
              </div>
            </div>

             {/* Tools */}
            <div className="mt-12">
              <h3 className="text-2xl font-bold mb-6">Languages & Tools</h3>
              <div className="flex flex-wrap justify-center items-center gap-4 max-w-2xl mx-auto">
                {portfolioData.tools.map(tool => (
                  <div key={tool} className="p-2 bg-slate-200 dark:bg-slate-800 rounded-lg flex items-center justify-center transition-transform hover:scale-110">
                    <TechIcon tool={tool} />
                  </div>
                ))}
              </div>
            </div>
          </div>
          <a href="#experience" className="mt-16 animate-bounce">
            <ArrowDown size={24} />
          </a>
        </section>

        {/* Section 2: Experience */}
        <section id="experience" className="py-24">
          <h2 className="text-4xl font-bold text-center mb-12">Work Experience</h2>
          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-1/2 -translate-x-1/2 w-0.5 h-full bg-sky-300 dark:bg-sky-700"></div>
            {portfolioData.experiences.map((exp, index) => (
              <div key={index} className="relative mb-12">
                <div className="absolute left-1/2 -translate-x-1/2 w-6 h-6 bg-sky-500 rounded-full border-4 border-slate-100 dark:border-slate-900"></div>
                <div className={`w-full flex ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                  <div className="w-5/12">
                    <div className={`p-6 bg-white dark:bg-slate-800 rounded-lg shadow-lg border border-slate-200 dark:border-slate-700 ${index % 2 === 0 ? 'text-left' : 'text-right'}`}>
                      <p className="text-sm text-sky-500 dark:text-sky-400 font-semibold mb-1">{exp.period}</p>
                      <h3 className="text-xl font-bold mb-1">{exp.role}</h3>
                      <p className="text-slate-600 dark:text-slate-400 mb-3">{exp.company}</p>
                      <p className="text-sm">{exp.description}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
        
        {/* Section 3: Education */}
        <section id="education" className="py-24 bg-slate-200 dark:bg-slate-800/50 rounded-lg">
          <h2 className="text-4xl font-bold text-center mb-12">Education</h2>
          <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-8 text-center">
            {portfolioData.education.map((edu, index) => (
              <div key={index} className="flex flex-col items-center p-6 bg-white dark:bg-slate-800 rounded-lg shadow-md">
                <div className="w-20 h-20 mb-4 bg-slate-200 dark:bg-slate-700 rounded-full flex items-center justify-center overflow-hidden">
                   <img src={edu.image} alt={`${edu.name} Logo`} className="w-full h-full object-contain" />
                </div>
                <h3 className="text-lg font-bold">{edu.name}</h3>
                <p className="text-slate-600 dark:text-slate-400">{edu.major}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 4: Projects / Work */}
        <section id="work" className="py-24">
          <h2 className="text-4xl font-bold text-center mb-12">Selected Projects</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {portfolioData.projects.map((project, index) => (
              <div key={index} className="group bg-white dark:bg-slate-800 rounded-lg shadow-lg overflow-hidden border border-slate-200 dark:border-slate-700 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
                <div className="relative h-48 bg-slate-200 dark:bg-slate-700 overflow-hidden">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
                   <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      {/* You can add a link to the project here */}
                      {/* <a href="#" className="text-white p-3 bg-sky-500 rounded-full"><ExternalLink/></a> */}
                   </div>
                </div>
                <div className="p-6">
                  <p className="text-sm text-sky-500 dark:text-sky-400 mb-1">{project.category}</p>
                  <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 h-20 overflow-hidden">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-xs bg-sky-100 text-sky-800 dark:bg-sky-900/50 dark:text-sky-300 px-2 py-1 rounded-full">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-700 mt-16">
        <div className="container mx-auto px-6 py-12 text-center">
            <h2 className="text-3xl font-bold mb-4">Interested in Collaborating?</h2>
            <p className="max-w-xl mx-auto text-slate-600 dark:text-slate-400 mb-8">
              I'm always open to discussing new projects, creative opportunities, or how I can be a part of your vision.
            </p>
            <a href={portfolioData.contact.resumeLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-sky-500 text-white font-bold py-3 px-8 rounded-full hover:bg-sky-600 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-sky-500/50">
              <Briefcase size={20} />
              View Resume
            </a>
            <div className="flex justify-center space-x-4 my-8">
              <a href={portfolioData.contact.linkedin} target="_blank" rel="noopener noreferrer" className="p-2 text-slate-500 hover:text-sky-500 transition-colors">
                <Linkedin size={24} />
              </a>
              <a href={portfolioData.contact.github} target="_blank" rel="noopener noreferrer" className="p-2 text-slate-500 hover:text-sky-500 transition-colors">
                <Github size={24} />
              </a>
              <a href={`mailto:${portfolioData.contact.email}`} className="p-2 text-slate-500 hover:text-sky-500 transition-colors">
                <Mail size={24} />
              </a>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {/* &copy; {new Date().getFullYear()} {portfolioData.name}.   */}
              &copy; {portfolioData.name}.
            </p>
        </div>
      </footer>
    </div>
  );
}
