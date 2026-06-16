import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Code2,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from "lucide-react";
import { FaCss3Alt, FaGithub, FaGitAlt, FaHtml5, FaJs, FaNodeJs, FaReact } from "react-icons/fa";
import {
  SiBootstrap,
  SiCplusplus,
  SiExpress,
  SiFramer,
  SiJsonwebtokens,
  SiMongodb,
  SiMysql,
  SiPostman,
  SiTailwindcss,
  SiVercel,
  SiVite,
} from "react-icons/si";

const resumePath = "/assets/ArpitPandey_13Aprit2026.pdf";
const photoPath = "/assets/arpit-photo.webp";
const googleFormLink = "https://forms.gle/Dz1ELZAvFX381pju6";
const githubProfile = "https://github.com/arpit0689";
const linkedinProfile = "https://www.linkedin.com/in/arpit-pandey-b2a41228b";

const navItems = ["Home", "About", "Skills", "Resume", "Projects", "Contact"];

const skillCards = [
  {
    title: "Frontend",
    text: "HTML, CSS, JavaScript, React.js, TailwindCSS, Bootstrap",
    icons: [
      [FaHtml5, "text-orange-500"],
      [FaCss3Alt, "text-sky-500"],
      [FaJs, "text-yellow-400"],
      [FaReact, "text-sky-400"],
      [SiTailwindcss, "text-cyan-400"],
      [SiBootstrap, "text-violet-500"],
    ],
  },
  {
    title: "Backend",
    text: "Node.js, Express.js, JWT, REST APIs",
    icons: [
      [FaNodeJs, "text-emerald-500"],
      [SiExpress, "text-slate-200"],
      [SiJsonwebtokens, "text-pink-400"],
      [Code2, "text-violet-400"],
    ],
  },
  {
    title: "Databases",
    text: "MongoDB, MySQL, Schema Design, Indexing",
    icons: [
      [SiMongodb, "text-green-500"],
      [SiMysql, "text-cyan-500"],
    ],
  },
  {
    title: "Developer Tools",
    text: "Git, GitHub, Postman, VS Code, Vercel",
    icons: [
      [FaGitAlt, "text-orange-600"],
      [FaGithub, "text-white"],
      [SiPostman, "text-orange-400"],
      [Code2, "text-blue-500"],
      [SiVercel, "text-white"],
    ],
  },
  {
    title: "Programming Languages",
    text: "C++, JavaScript, SQL",
    icons: [
      [SiCplusplus, "text-blue-500"],
      [FaJs, "text-yellow-400"],
      [SiMysql, "text-cyan-500"],
    ],
  },
];

const projects = [
  {
    title: "AdaptPrep",
    subtitle: "Adaptive Exam Preparation & Productivity Platform",
    text: "A responsive learning and productivity platform with dashboards, roadmap views, analytics widgets, streak tracking, and study planning UI.",
    stack: ["React", "Vite", "Tailwind", "Framer Motion", "Recharts", "Zustand"],
    github: "https://github.com/arpit0689/AdaptPrep",
  },
  {
    title: "StreamyFi",
    subtitle: "Modern Real-Time Communication Platform",
    text: "A real-time chat interface focused on clean conversation layouts, activity states, smooth message transitions, and mobile-friendly UI.",
    stack: ["React", "Tailwind CSS", "Stream API"],
    github: "https://github.com/arpit0689/Streamyfi",
  },
  {
    title: "TextAlchemy",
    subtitle: "AI-Powered Text Processing Platform",
    text: "A modern text-processing frontend with authentication screens, dashboard cards, copy/download actions, and clear analytics sections.",
    stack: ["React", "Vite", "Tailwind", "Framer Motion"],
    github: "https://github.com/arpit0689/TextAlchemy.",
  },
  {
    title: "Bill Splitting & Expense Sharing Calculator",
    subtitle: "Responsive bill-sharing utility",
    text: "A responsive utility that helps users split bills accurately by calculating taxes, tips, and individual contributions using equal or custom expense sharing.",
    stack: ["React", "Vite", "JavaScript", "CSS", "Local Storage"],
    github: "https://github.com/arpit0689/Smart-Split-Bill-Calculator",
  },
];

const education = [
  ["2023 - Present", "Bachelor of Computer Application (BCA)", "Mangalamay Institute Of Engineering and Technology", "CGPA: 8.0"],
  ["Completed", "Higher Secondary School", "RPJSSM Naugarh", "75%"],
  ["Completed", "Secondary Education", "RPJSSM Naugarh", "80%"],
];

const certifications = [
  "Modern Web Development - Infosys Springboard",
  "Database Management System - Udemy",
  "Introduction to Networking - NVIDIA",
];

function scrollTo(id) {
  document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition ${scrolled ? "bg-white/90 shadow-sm backdrop-blur" : "bg-white/75 backdrop-blur"}`}>
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <button onClick={() => scrollTo("home")} className="rounded-xl bg-blue-600 px-4 py-2 text-xl font-black tracking-tight text-white shadow-sm transition hover:bg-blue-700">
          Arpit Pandey
        </button>

        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <button key={item} onClick={() => scrollTo(item)} className="text-sm font-semibold text-slate-600 transition hover:text-blue-600">
              {item}
            </button>
          ))}
        </div>

        <button onClick={() => setOpen((value) => !value)} className="rounded-lg border border-slate-200 p-2 md:hidden" aria-label="Toggle navigation">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open ? (
        <div className="border-t border-slate-100 bg-white px-5 py-4 md:hidden">
          <div className="mx-auto grid max-w-6xl gap-3">
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() => {
                  scrollTo(item);
                  setOpen(false);
                }}
                className="rounded-lg px-2 py-2 text-left text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}

function SectionTitle({ label, title, text }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45 }}
      className="mb-8 text-center"
    >
      <p className="mb-3 text-sm font-bold uppercase tracking-[0.22em] text-blue-600">{label}</p>
      <h2 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">{title}</h2>
      {text ? <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600">{text}</p> : null}
    </motion.div>
  );
}

function Hero() {
  return (
    <section id="home" className="px-5 pt-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 py-12 lg:grid-cols-[1.08fr_0.92fr]">
        <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
          <p className="mb-4 text-lg font-bold text-blue-600">Hello!</p>
          <h1 className="max-w-3xl text-5xl font-black tracking-tight text-slate-950 sm:text-6xl">
            I'm Arpit Pandey
          </h1>
          <h2 className="mt-5 text-2xl font-bold text-slate-800 sm:text-3xl">
            Full Stack MERN Developer
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            BCA student and MERN stack developer passionate about building clean, responsive, scalable, and high-performance web applications.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={() => scrollTo("projects")} className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 font-bold text-white transition hover:bg-blue-700">
              My Works <ArrowUpRight size={18} />
            </button>
            <a href={githubProfile} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-3 font-bold text-slate-900 transition hover:border-blue-500 hover:text-blue-600">
              <Github size={18} /> GitHub
            </a>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.55, delay: 0.08 }} className="mx-auto w-full max-w-md">
          <img src={photoPath} alt="Arpit Pandey" className="h-[440px] w-full rounded-[1.45rem] object-cover object-top" />
        </motion.div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="px-5 py-12">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.22em] text-blue-600">About</p>
            <h2 className="text-4xl font-extrabold tracking-tight text-slate-950">About Me</h2>
            <p className="mt-6 leading-8 text-slate-600">
              Full stack MERN developer and BCA student with experience building responsive, clean, and user-friendly web applications. Strong in React.js, Node.js, Express.js, MongoDB, Tailwind CSS, backend integration, REST APIs, and database-driven application workflows.
            </p>
            <ul className="mt-7 grid gap-3 text-slate-700">
              <li><b>Profile:</b> Full Stack MERN Developer</li>
              <li><b>Domain:</b> Software Development, Web Development, Full Stack Development</li>
              <li><b>Education:</b> Bachelor of Computer Application</li>
              <li><b>Language:</b> English, Hindi</li>
              <li><b>Skills:</b> JavaScript, React.js, Tailwind CSS, Node.js, Express.js, MongoDB, REST APIs</li>
              <li><b>Interest:</b> UI/UX, Responsive Design, Coding, Modern Web Apps</li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="px-5 py-12">
      <div className="mx-auto max-w-6xl">
        <SectionTitle label="Skills" title="Skills" text="My technical stack across frontend, backend, databases, tools, and programming languages." />
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {skillCards.map((card) => (
            <motion.article
              key={card.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-lg bg-[#191919] p-8 text-center shadow-xl shadow-slate-200 ring-1 ring-black/5 transition hover:-translate-y-1"
            >
              <h3 className="text-3xl font-extrabold tracking-tight text-white">{card.title}</h3>
              <p className="mx-auto mt-7 min-h-14 max-w-sm text-lg font-semibold leading-8 text-neutral-400">{card.text}</p>
              <div className="mt-8 grid grid-cols-3 justify-items-center gap-x-8 gap-y-10">
                {card.icons.map(([Icon, color], index) => (
                  <Icon key={`${card.title}-${index}`} className={`h-14 w-14 ${color}`} />
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Resume() {
  return (
    <section id="resume" className="section-wash px-5 py-12">
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          label="Resume"
          title="Resume"
          text="Full stack MERN developer passionate about creating modern responsive digital experiences, scalable interfaces, backend APIs, and high-performance web applications."
        />

        <h3 className="mb-6 text-center text-3xl font-extrabold text-slate-950">Education</h3>
        <div className="mx-auto max-w-4xl">
          <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
            <div className="space-y-6">
              {education.map(([year, title, place, grade]) => (
                <div key={title} className="border-l-4 border-blue-600 pl-5">
                  <p className="text-sm font-bold text-blue-600">{year}</p>
                  <h4 className="mt-1 text-lg font-extrabold text-slate-950">{title}</h4>
                  <p className="mt-1 text-slate-600">{place}</p>
                  <p className="mt-1 text-sm font-bold text-slate-700">{grade}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 text-center">
          <a href={resumePath} download className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-8 py-4 font-bold text-white transition hover:bg-blue-700">
            <Download size={18} /> Download CV
          </a>
        </div>

        <div className="mt-8 rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
          <h3 className="mb-5 flex items-center gap-2 text-2xl font-extrabold text-slate-950">
            <Award className="text-blue-600" /> Certifications & Achievements
          </h3>
          <div className="grid gap-4 md:grid-cols-3">
            {certifications.map((item) => (
              <div key={item} className="rounded-2xl bg-slate-50 p-5 text-sm font-semibold text-slate-700 ring-1 ring-slate-200">
                {item}
              </div>
            ))}
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {["Top 3 in Inter-College Hackathon", "150+ Coding Challenges Solved", "Multiple Full-Stack Projects Built"].map((item) => (
              <div key={item} className="rounded-2xl bg-blue-50 p-5 text-sm font-bold text-blue-900 ring-1 ring-blue-100">
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="px-5 py-12">
      <div className="mx-auto max-w-6xl">
        <SectionTitle label="Projects" title="Projects" text="Below are selected frontend and MERN stack projects focused on clean UI, responsive layouts, and useful application flows." />
        <div className="grid gap-6 md:grid-cols-3">
          {projects.map((project) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex min-h-full flex-col rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200"
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                <Code2 size={28} />
              </div>
              <h3 className="text-xl font-extrabold text-slate-950">{project.title}</h3>
              <p className="mt-2 font-bold text-blue-600">{project.subtitle}</p>
              <p className="mt-4 flex-1 leading-7 text-slate-600">{project.text}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <span key={item} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">
                    {item}
                  </span>
                ))}
              </div>
              <a href={project.github} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 font-bold text-blue-600 hover:text-blue-800">
                View on GitHub <ExternalLink size={16} />
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="section-wash px-5 py-12">
      <div className="mx-auto max-w-6xl">
        <SectionTitle label="Contact" title="Contact Me" text="Below are the details to reach out to me for internships, frontend roles, or project collaboration." />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            [MapPin, "Address", "Greater Noida, India", "#"],
            [Phone, "Contact Number", "+91 9554511276", "tel:+919554511276"],
            [Mail, "Email Address", "pandeyarpit1707@gmail.com", "mailto:pandeyarpit1707@gmail.com"],
            [Linkedin, "LinkedIn", "Arpit Pandey", linkedinProfile],
          ].map(([Icon, title, value, href]) => (
            <a key={title} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noreferrer" : undefined} className="rounded-3xl bg-white p-7 text-center shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-lg">
              <span className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 text-blue-600">
                <Icon size={28} />
              </span>
              <h3 className="text-lg font-extrabold text-slate-950">{title}</h3>
              <p className="mt-3 break-words text-sm text-slate-600">{value}</p>
            </a>
          ))}
        </div>

        <div className="mt-10 rounded-3xl bg-white p-8 text-center shadow-sm ring-1 ring-slate-200">
          <h3 className="text-2xl font-extrabold text-slate-950">Have a Question?</h3>
          <a href={googleFormLink} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 font-bold text-white transition hover:bg-blue-700">
            Click Here <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-white px-5 py-8 text-center text-sm text-slate-500">
      <div className="mx-auto max-w-6xl border-t border-slate-200 pt-8">
        Copyright (c) 2026 Arpit Pandey. All rights reserved.
      </div>
    </footer>
  );
}

function App() {
  return (
    <div className="animated-bg min-h-screen text-slate-900">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Resume />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
