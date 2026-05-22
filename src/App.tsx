/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { 
  Menu, 
  Terminal, 
  ArrowRight, 
  ExternalLink, 
  Link as LinkIcon, 
  ChevronRight, 
  History,
  Send,
  Mail,
  MapPin,
  Code as CodeIcon,
  User,
  Layers,
  MessageSquare,
  Github,
  Linkedin,
  Twitter,
  FileText,
  GitCommitVertical,
  Copy,
  Check
} from 'lucide-react';

// --- Constants & Types ---

const PROJECTS = [
  {
    id: 1,
    title: "Task Manager App",
    categories: ["Django REST Framework", "React"],
    tags: ["Productivity", "Tasks"],
    description: "A productivity app to manage tasks, deadlines, and team collaboration.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB2NCV6sQY0sFdiYaEW7bxwiMqfmNR1nORuhwldPnp5bAsVr3EXCtwPHe9c4limbMYVcDFwx9uQIgO_nLsZYdzmfollZIBbLKW8rpqtzdZW-kpvAJsQoSCeeV4nbXrX4VRyCsM8IGAmqhYcdCGY94jh2QfapTVrEWV2t8NjUYHSuI6oa8aA5WdQdH28DOuk6HIhQ6wdTArkn1Q64fy4HR-zigZI0FCu32dStYScyIzcP_3k-b9JxubEomoJfx4n8FBulaH9lbGdC_Un"
  },
  {
    id: 2,
    title: "College Library System",
    categories: ["Django", "Svelte"],
    tags: ["Education", "Management"],
    description: "This is one of the most important latest technologies used to achieve this milestone.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA9m-Dc_qZRpvQSFkQ9SYzVYGAdQiEMhxd9nAi4apzmBlOeRMJ7U0kXrppcd41pCH2PKaj0GDAUpEPcYaJzQMknrU4NoXBXkeIhDHY_oYHe7-8L23YHJLM6BjVwN83m8pWCeEl5u2GbrYO5TWV9bH_AahjkpcsJ4e6u8um5vO3sRwGAGhKDlfAz2jncH29x58tX_R0jN6l99E_B3CtT90280zD0Ahw2TZRNb5mpVH-puLPmpYE6ZzM50THKgvmIu--ZXCToOYnwABwG"
  }
];

const MILESTONES = [
  {
    year: "2023 - Present",
    title: "Lead Architect @ TechFlow",
    description: "Scaled a Django-based microservices architecture to handle 1M+ daily active users, optimizing database performance by 40%."
  },
  {
    year: "2022",
    title: "AI Integration Specialist",
    description: "Implemented Gemini-powered automated support systems for enterprise clients, reducing response times by 80%."
  },
  {
    year: "2021",
    title: "Senior Full-Stack Developer",
    description: "Pioneered Svelte adoption for high-performance financial dashboards, leading a team of 12 developers."
  },
  {
    year: "2019",
    title: "CS Excellence Award",
    description: "Graduated with honors, specializing in distributed systems and advanced cryptography."
  }
];

const SKILLS = {
  backend: ["Django", "Python", "Node.js", "PostgreSQL", "Redis"],
  frontend: ["Svelte", "React", "Tailwind CSS", "TypeScript", "D3.js"],
  infrastructure: ["AWS", "Docker", "Kubernetes", "CI/CD", "Terraform"],
  ai: ["Gemini API", "LangChain", "OpenAI", "PyTorch"]
};

const SKILL_DETAILS: Record<string, { level: string; desc: string }> = {
  // Backend
  "Django": { level: "Enterprise-grade", desc: "7+ years. Scaled microservices to 1M+ active users." },
  "Python": { level: "Expert", desc: "Core language. Advanced backend scaffolding and optimization." },
  "Node.js": { level: "Advanced", desc: "High-concurrency streaming APIs and reverse proxies." },
  "PostgreSQL": { level: "Expert", desc: "Complex relational modeling, indexing, and query tuning." },
  "Redis": { level: "Advanced", desc: "High-performance session caching and event pub-sub." },
  // Frontend
  "Svelte": { level: "Core Expertise", desc: "Our primary tool for blazing-fast, lightweight frontends." },
  "React": { level: "Practitioner", desc: "Used for high-fidelity dashboards and complex enterprise modules." },
  "Tailwind CSS": { level: "Elite Mastery", desc: "Modern utility-first styling with fully customized tokens." },
  "TypeScript": { level: "Senior Mastery", desc: "100% strictly typed code architectures for error-free software." },
  "D3.js": { level: "Specialist", desc: "Interactive charts and fully customized data visualization canvases." },
  // Infrastructure
  "AWS": { level: "Cloud Architect", desc: "Highly available serverless and container deployment schemes." },
  "Docker": { level: "Advanced", desc: "Hermetic containerization and clean reproducible builds." },
  "Kubernetes": { level: "Specialist", desc: "Self-healing clusters and automated scale-to-zero nodes." },
  "CI/CD": { level: "Practitioner", desc: "Fully automated pull-request checks and deployment pipelines." },
  "Terraform": { level: "Advanced", desc: "Infrastructure as Code for robust reproducible cloud environments." },
  // AI/ML
  "Gemini API": { level: "AI Pioneer", desc: "Smart AI agents, reasoning models, and prompt chain integration." },
  "LangChain": { level: "Specialist", desc: "Dynamic RAG pipelines and autonomous tool calling agents." },
  "OpenAI": { level: "Practitioner", desc: "Co-pilots, custom GPT orchestrations, and prompt engineering." },
  "PyTorch": { level: "Researcher", desc: "Custom model fine-tunes, loss optimization, and feature weighting." }
};

// --- Components ---

const Navbar = () => (
  <header className="fixed top-0 left-0 w-full z-50 glass-card h-16 flex items-center justify-between px-6 md:px-16 transition-all duration-300">
    <div className="flex items-center gap-3">
      <Menu className="text-primary-brand md:hidden cursor-pointer" size={24} />
      <span className="font-hanken text-xl md:text-2xl font-extrabold tracking-tighter text-primary-brand">ARCHITECT</span>
    </div>
    <div className="hidden md:flex items-center gap-8">
      {['Work', 'Bio', 'Path', 'Reach'].map((item) => (
        <a 
          key={item} 
          href={`#${item}`} 
          className="text-text-secondary hover:text-primary-brand transition-colors font-medium"
        >
          {item}
        </a>
      ))}
    </div>
    <div className="p-2 glass-card rounded-lg cursor-pointer">
      <Terminal className="text-primary-brand" size={20} />
    </div>
  </header>
);

const Hero = () => {
  const { scrollY } = useScroll();
  
  // Parallax transformations for layered depth as the user scrolls
  const yBadge = useTransform(scrollY, [0, 500], [0, -35]);
  const yTitle = useTransform(scrollY, [0, 500], [0, -60]);
  const yText = useTransform(scrollY, [0, 500], [0, -25]);
  const yButtons = useTransform(scrollY, [0, 500], [0, -10]);
  const opacityHero = useTransform(scrollY, [0, 600], [1, 0.15]);

  return (
    <section className="min-h-[85vh] flex flex-col justify-center px-6 md:px-16 pt-24 pb-16 bg-mesh relative overflow-hidden">
      <motion.div 
        style={{ y: yBadge }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card mb-8 w-fit"
      >
        <span className="w-2 h-2 rounded-full bg-primary-brand animate-pulse"></span>
        <span className="font-mono text-[10px] md:text-xs text-primary-brand tracking-widest uppercase font-bold">AVAILABLE FOR ELITE PROJECTS</span>
      </motion.div>
      
      <motion.h1 
        style={{ y: yTitle, opacity: opacityHero }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="font-hanken text-5xl md:text-8xl mb-6 font-extrabold leading-[1.1] tracking-tighter text-white"
      >
        ELITE FULL-STACK<br />
        <span className="accent-gradient">ARCHITECT.</span>
      </motion.h1>
      
      <motion.p 
        style={{ y: yText, opacity: opacityHero }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="text-lg md:text-xl text-text-secondary max-w-xl mb-12"
      >
        Engineering high-performance digital ecosystems with <span className="text-primary-brand font-semibold">Django, Svelte</span>, and <span className="text-secondary-brand font-semibold">Generative AI</span>. Where precision meets innovation.
      </motion.p>
      
      <motion.div 
        style={{ y: yButtons }}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="flex flex-col md:flex-row gap-4"
      >
        <button className="bg-primary-container text-white font-bold px-8 py-5 rounded-2xl flex items-center justify-center gap-2 hover:shadow-[0_0_25px_rgba(128,131,255,0.4)] transition-all transform hover:scale-[1.02]">
          START A PROJECT
          <ArrowRight size={18} />
        </button>
        <button className="border border-white/10 text-white font-bold px-8 py-5 rounded-2xl hover:bg-white/5 transition-all">
          VIEW ARCHIVE
        </button>
      </motion.div>
    </section>
  );
};

interface ProjectCardProps {
  project: typeof PROJECTS[0];
  key?: number;
}

const ProjectCard = ({ project }: ProjectCardProps) => (
  <motion.div 
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    whileHover={{ 
      y: -8,
      scale: 1.01,
      transition: { duration: 0.4, ease: "easeOut" }
    }}
    viewport={{ once: true }}
    className="group relative rounded-[2rem] overflow-hidden glass-card transition-all duration-500 hover:shadow-[0_20px_50px_rgba(192,193,255,0.15)] hover:border-primary-brand/30"
  >
    <div className="aspect-[16/9] w-full overflow-hidden">
      <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
      <div className="absolute inset-0 bg-gradient-to-t from-surface-dim via-surface-dim/20 to-transparent"></div>
    </div>
    
    <div className="absolute top-6 left-6 flex gap-2">
      {project.categories.map(cat => (
        <span key={cat} className="glass-card bg-surface-container/60 text-[10px] px-3 py-1.5 rounded-lg border border-white/10 uppercase tracking-tighter text-white font-bold">
          {cat}
        </span>
      ))}
    </div>
    
    <div className="p-8">
      <h3 className="font-hanken text-3xl mb-2 group-hover:text-primary-brand transition-colors font-bold tracking-tight">{project.title}</h3>
      <div className="flex gap-4 mb-4">
        {project.tags.map(tag => (
          <span key={tag} className="text-secondary-brand text-[11px] font-bold tracking-widest uppercase">{tag}</span>
        ))}
      </div>
      <p className="text-text-secondary mb-8">{project.description}</p>
      
      <div className="flex justify-between items-center border-t border-white/5 pt-6">
        <div className="flex gap-4">
          <LinkIcon className="text-text-secondary cursor-pointer hover:text-primary-brand" size={20} />
          <ExternalLink className="text-text-secondary cursor-pointer hover:text-primary-brand" size={20} />
        </div>
        <button className="text-primary-brand font-bold text-sm flex items-center gap-1 group/btn">
          CASE STUDY 
          <ChevronRight size={16} className="transition-transform group-hover/btn:translate-x-1" />
        </button>
      </div>
    </div>
  </motion.div>
);

const STATS = [
  { value: "50+", label: "Projects Completed", description: "Production systems delivered globally" },
  { value: "7+", label: "Years Experience", description: "Full-stack & AI architecture" },
  { value: "30+", label: "Clients Served", description: "Enterprise partners & startups" }
];

const skillsContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05
    }
  }
};

const skillItemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 120,
      damping: 14
    }
  }
};

const Projects = () => (
  <section id="Work" className="px-6 md:px-16 py-20">
    <div className="mb-12">
      <h2 className="font-hanken text-4xl mb-4 font-bold tracking-tight">Selected Projects</h2>
      <p className="text-text-secondary text-lg">A collection of production-grade systems built with modern stacks and AI integration.</p>
    </div>

    {/* Metrics Row for Social Proof */}
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16">
      {STATS.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          whileHover={{ 
            y: -4, 
            scale: 1.02, 
            borderColor: "rgba(192, 193, 255, 0.2)",
            boxShadow: "0 15px 30px rgba(192, 193, 255, 0.08)"
          }}
          className="glass-card p-6 rounded-2xl flex flex-col justify-center border border-white/5 bg-surface-container/20 group relative overflow-hidden transition-all duration-300"
        >
          {/* Subtle back-glow */}
          <div className="absolute -right-8 -bottom-8 w-24 h-24 bg-primary-brand/5 blur-[35px] rounded-full group-hover:bg-primary-brand/10 transition-colors" />
          
          <div className="font-hanken text-4xl md:text-5xl font-extrabold text-white group-hover:text-primary-brand transition-colors tracking-tight text-glow mb-1">
            {stat.value}
          </div>
          <div className="font-sans text-sm font-semibold text-white/95 mb-0.5">
            {stat.label}
          </div>
          <div className="font-sans text-xs text-text-secondary">
            {stat.description}
          </div>
        </motion.div>
      ))}
    </div>
    
    <div className="flex flex-wrap gap-3 mb-12">
      <span className="bg-primary-brand text-surface-dim px-6 py-2 rounded-full font-bold text-sm cursor-pointer">All</span>
      {['Django REST', 'React', 'Tailwind', 'Svelte'].map(filter => (
        <span key={filter} className="glass-card text-text-secondary hover:text-white px-6 py-2 rounded-full font-bold text-sm cursor-pointer transition-colors whitespace-nowrap">
          {filter}
        </span>
      ))}
    </div>
    
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
      {PROJECTS.map(project => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  </section>
);

const Bio = () => {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  return (
    <section id="Bio" className="px-6 md:px-16 py-20 overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
        <div>
          <h2 className="font-hanken text-5xl md:text-7xl mb-10 font-extrabold leading-[1.1] tracking-tighter uppercase text-white bg-gradient-to-r from-white via-white/85 to-white/40 bg-clip-text text-transparent">
            ARCHITECTING<br />
            DIGITAL<br />
            EXCELLENCE.
          </h2>
          <div className="space-y-6 text-text-secondary text-lg leading-relaxed">
            <p>I don't just write code; I build <span className="text-white font-bold">resilient systems</span> that solve complex business problems. With over 7 years of experience in full-stack architecture, my approach is rooted in the philosophy of <span className="text-primary-brand italic font-semibold">"Performance by Design."</span></p>
            <p>My expertise lies at the intersection of robust backend engineering with Django and fluid, reactive frontend experiences with Svelte. I believe that every line of code should serve a purpose, and every system should be built to scale from day one.</p>
            <p>Currently, I'm focused on integrating <span className="text-white font-bold">Generative AI</span> into production workflows, moving beyond simple wrappers to create truly intelligent, autonomous applications.</p>
          </div>
          
          <div className="mt-16 space-y-10">
            {Object.entries(SKILLS).map(([category, items]) => (
              <div key={category}>
                <span className="font-mono text-xs text-primary-brand tracking-[0.3em] uppercase block mb-4 font-bold">{category}</span>
                <motion.div 
                  variants={skillsContainerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-50px" }}
                  className="flex flex-wrap gap-2"
                >
                  {items.map(skill => (
                    <div key={skill} className="relative inline-block">
                      <motion.span 
                        variants={skillItemVariants}
                        onMouseEnter={() => setHoveredSkill(skill)}
                        onMouseLeave={() => setHoveredSkill(null)}
                        whileHover={{ scale: 1.05, borderColor: "rgba(192, 193, 255, 0.2)" }}
                        className="glass-card px-5 py-2.5 rounded-xl text-sm font-medium text-white/80 border-white/5 inline-block cursor-pointer select-none"
                      >
                        {skill}
                      </motion.span>
                      <AnimatePresence>
                        {hoveredSkill === skill && SKILL_DETAILS[skill] && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 8 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 4 }}
                            transition={{ duration: 0.15, ease: "easeOut" }}
                            className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-64 p-4 rounded-xl glass-card bg-surface-bright/95 shadow-xl z-50 pointer-events-none border border-primary-brand/30"
                          >
                            <div className="font-mono text-[10px] text-primary-brand uppercase tracking-widest font-bold mb-1">
                              {SKILL_DETAILS[skill].level}
                            </div>
                            <div className="text-xs text-white/90 leading-normal font-sans">
                              {SKILL_DETAILS[skill].desc}
                            </div>
                            {/* Arrow indicator */}
                            <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 border-4 border-transparent border-t-surface-bright" />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </motion.div>
              </div>
            ))}
          </div>
          
          <button className="mt-16 glass-card bg-surface-bright/40 text-white font-bold px-10 py-5 rounded-2xl flex items-center gap-3 hover:bg-surface-bright transition-all">
            Download Full CV
            <FileText size={20} />
          </button>
        </div>
      
      <div className="relative">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative z-10 p-2 rounded-[2.5rem] glass-card border-white/10 group overflow-hidden"
        >
          <div className="aspect-[4/5] rounded-[2rem] overflow-hidden grayscale brightness-75 transition-all duration-700 group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-105">
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAekzUHKzZb_kvsulLsIFngHxk3ydX9NWAxt8owUqmbAw8SIy37CZpn1xsVWIICo3px2ceiCxv76hnyM0Wn8KzFIIa8VqhmwHeHhBowZFmJcCYCTgIy25NiKsG-SqwW9GEvpSQMn8mHqWRtPKnKcrZtBhw6bZArAav8yVD7AqcAU-hbuJyBJTr411NOA13sXammSnf0ZJL6Kz3n84hPKHnpAI9G8xplG57DWX3904pGjovXfCkiZcIXkrCQYTwAqIqSkclGTZXyPtlg" className="w-full h-full object-cover" alt="Portrait" />
          </div>
          <div className="absolute bottom-12 left-12 z-20">
            <h4 className="font-hanken text-4xl text-white font-extrabold tracking-tight mb-1">Elite Architect</h4>
            <p className="text-primary-brand font-mono text-sm tracking-widest font-bold">Full-Stack & AI Specialist</p>
          </div>
        </motion.div>
        
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-primary-brand/10 blur-[100px] rounded-full"></div>
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-secondary-brand/10 blur-[100px] rounded-full"></div>
      </div>
    </div>
  </section>
  );
};

const Timeline = () => (
  <section id="Path" className="px-6 md:px-16 py-20 bg-surface-base/30">
    <div className="flex items-center gap-3 mb-16">
      <History className="text-primary-brand" size={28} />
      <h2 className="font-hanken text-4xl font-bold tracking-tight">Key Milestones</h2>
    </div>
    
    <div className="relative ml-4 space-y-16">
      <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary-brand via-white/10 to-transparent"></div>
      
      {MILESTONES.map((stone, idx) => (
        <motion.div 
          key={idx}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: idx * 0.1 }}
          className="relative pl-12 group"
        >
          <div className={`absolute left-[-7px] top-1.5 w-3.5 h-3.5 rounded-full ${idx === 0 ? 'bg-primary-brand ring-4 ring-primary-brand/20' : 'bg-surface-container border border-primary-brand/40'} transition-all group-hover:scale-125`}></div>
          <span className="text-primary-brand font-bold font-mono text-sm mb-2 block">{stone.year}</span>
          <h3 className="font-hanken text-2xl font-bold mb-3 tracking-tight text-white">{stone.title}</h3>
          <p className="text-text-secondary text-lg max-w-3xl leading-relaxed">{stone.description}</p>
        </motion.div>
      ))}
    </div>
  </section>
);

interface ContactProps {
  onCopyEmail: (message: string) => void;
}

const Contact = ({ onCopyEmail }: ContactProps) => {
  const handleCopyEmail = () => {
    navigator.clipboard.writeText("azmatntc@gmail.com")
      .then(() => {
        onCopyEmail("Email copied to clipboard!");
      })
      .catch(() => {
        onCopyEmail("Failed to copy email.");
      });
  };

  return (
    <section id="Reach" className="px-6 md:px-16 py-24">
      <div className="glass-card rounded-[3rem] p-8 md:p-20 relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary-brand/5 blur-[100px] rounded-full"></div>
        
        <div className="max-w-2xl mx-auto text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-surface-container mb-8">
            <span className="w-2 h-2 rounded-full bg-tertiary-brand"></span>
            <span className="font-mono text-[10px] md:text-xs text-tertiary-brand tracking-[0.2em] uppercase font-bold">AVAILABLE FOR NEW PROJECTS</span>
          </div>
          <h2 className="font-hanken text-5xl md:text-7xl mb-6 font-extrabold tracking-tighter uppercase leading-tight">
            LET'S BUILD<br />
            SOMETHING <span className="accent-gradient">ELITE.</span>
          </h2>
          <p className="text-text-secondary text-lg md:text-xl">
            Ready to transform your vision into a high-performance digital reality? Drop a message below and let's discuss your next breakthrough.
          </p>
        </div>
        
        <form className="max-w-xl mx-auto space-y-8">
          {[
            { label: 'IDENTITY', placeholder: 'Your Name', type: 'text' },
            { label: 'DIGITAL ADDRESS', placeholder: 'email@example.com', type: 'email' }
          ].map(field => (
            <div key={field.label} className="space-y-4">
              <label className="font-mono text-[10px] text-text-secondary tracking-[0.3em] font-bold ml-2">{field.label}</label>
              <input 
                type={field.type}
                placeholder={field.placeholder} 
                className="w-full glass-card bg-surface-dim/45 border-white/10 rounded-2xl py-6 px-8 focus:ring-2 focus:ring-primary-brand focus:border-transparent outline-none transition-all placeholder:text-white/40 text-white font-medium"
              />
            </div>
          ))}
          <div className="space-y-4">
            <label className="font-mono text-[10px] text-text-secondary tracking-[0.3em] font-bold ml-2">PROJECT BRIEF</label>
            <textarea 
              rows={5}
              placeholder="Tell me about your vision..." 
              className="w-full glass-card bg-surface-dim/45 border-white/10 rounded-2xl py-6 px-8 focus:ring-2 focus:ring-primary-brand focus:border-transparent outline-none transition-all placeholder:text-white/40 text-white font-medium resize-none"
            ></textarea>
          </div>
          <button className="w-full bg-primary-container text-white font-bold py-6 rounded-2xl flex items-center justify-center gap-3 hover:scale-[1.01] transition-transform active:scale-95 shadow-xl shadow-primary-brand/10">
            <Send size={20} />
            INITIATE CONTACT
          </button>
        </form>
        
        <div className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-10 border-t border-white/5 pt-16">
          <div 
            onClick={handleCopyEmail}
            className="flex items-center gap-6 cursor-pointer group/email p-4 -m-4 rounded-3xl hover:bg-white/[0.03] transition-all duration-300"
          >
            <div className="w-14 h-14 rounded-2xl glass-card flex items-center justify-center text-primary-brand group-hover/email:bg-primary-brand/10 transition-colors">
              <Mail size={24} />
            </div>
            <div className="flex-1">
              <span className="font-mono text-[10px] text-text-secondary tracking-widest font-bold block mb-1">EMAIL</span>
              <span className="text-lg text-white font-medium group-hover/email:text-primary-brand transition-colors flex items-center gap-2">
                azmatntc@gmail.com
                <Copy size={16} className="text-text-secondary/80 group-hover/email:scale-110 transition-transform" />
              </span>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="w-14 h-14 rounded-2xl glass-card flex items-center justify-center text-primary-brand">
              <MapPin size={24} />
            </div>
            <div>
              <span className="font-mono text-[10px] text-text-secondary tracking-widest font-bold block mb-1">LOCATION</span>
              <span className="text-lg text-white font-medium">Remote / Global</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="px-6 md:px-16 py-16 flex flex-col items-center gap-8 text-center border-t border-white/5 bg-surface-dim pb-32 md:pb-16">
    <span className="font-hanken text-2xl font-extrabold tracking-tighter text-white">ARCHITECT.</span>
    <div className="flex gap-10">
      {[
        { Icon: Linkedin, label: 'LinkedIn' },
        { Icon: Github, label: 'GitHub' },
        { Icon: Twitter, label: 'Twitter' }
      ].map(({ Icon, label }) => (
        <a key={label} href="#" className="flex items-center gap-2 text-text-secondary hover:text-primary-brand transition-colors text-sm font-bold">
          <Icon size={18} />
          {label}
        </a>
      ))}
    </div>
    <p className="font-mono text-xs text-text-secondary tracking-widest font-medium opacity-50">
      © 2024 ARCHITECTING EXCELLENCE. BUILT FOR PERFORMANCE.
    </p>
  </footer>
);

const MobileNav = () => (
  <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] glass-card rounded-2xl p-4 flex justify-around items-center md:hidden z-50">
    {[
      { Icon: CodeIcon, label: 'Work', href: '#Work' },
      { Icon: User, label: 'Bio', href: '#Bio' },
      { Icon: GitCommitVertical, label: 'Path', href: '#Path' },
      { Icon: Mail, label: 'Reach', href: '#Reach' }
    ].map(({ Icon, label, href }) => (
      <a key={label} href={href} className="flex flex-col items-center gap-1 text-text-secondary hover:text-primary-brand active:text-primary-brand transition-colors">
        <Icon size={20} />
        <span className="text-[10px] font-bold uppercase tracking-widest font-mono">{label}</span>
      </a>
    ))}
  </nav>
);

const ChatToggle = () => (
  <motion.button 
    whileHover={{ scale: 1.1 }}
    whileTap={{ scale: 0.9 }}
    className="fixed bottom-24 right-6 md:bottom-10 md:right-10 w-16 h-16 rounded-full bg-primary-container text-white shadow-2xl flex items-center justify-center z-40"
  >
    <MessageSquare size={28} />
  </motion.button>
);

export default function App() {
  const [toast, setToast] = useState<string | null>(null);

  const triggerToast = (message: string) => {
    setToast(message);
  };

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        setToast(null);
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  return (
    <div className="min-h-screen bg-surface-dim text-white scroll-smooth selection:bg-primary-brand/30 transition-colors duration-300">
      <Navbar />
      <main className="max-w-7xl mx-auto">
        <Hero />
        <Projects />
        <Bio />
        <Timeline />
        <Contact onCopyEmail={triggerToast} />
        <Footer />
      </main>
      <MobileNav />
      <ChatToggle />

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed bottom-24 md:bottom-10 left-1/2 -translate-x-1/2 z-50 px-6 py-3.5 rounded-full glass-card bg-surface-container-high/90 border-primary-brand/30 shadow-[0_10px_30px_rgba(192,193,255,0.2)] flex items-center gap-2"
          >
            <Check size={16} className="text-primary-brand animate-pulse" />
            <span className="text-white font-medium text-sm tracking-wide">{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

