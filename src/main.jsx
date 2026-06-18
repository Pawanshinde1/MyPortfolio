import React, { Suspense, memo, useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls, Stars } from '@react-three/drei';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  BriefcaseBusiness,
  Code2,
  Database,
  ExternalLink,
  FileBadge,
  Gamepad2,
  GraduationCap,
  Github,
  Linkedin,
  Mail,
  Menu,
  Phone,
  Sparkles,
  Store,
  Workflow,
  X
} from 'lucide-react';
import './styles.css';

const profile = {
  name: 'Pawan Indrabhan Shinde',
  role: 'Computer Engineering Student and Full-Stack Developer',
  email: 'shindepawan333@gmail.com',
  phone: '7218396553',
  linkedin: 'https://www.linkedin.com/in/pawan-shinde-ab9a14280/',
  github: 'https://github.com/Pawanshinde1',
  resume: '/resume/pawans_resume.pdf',
  summary:
    'I build clean full-stack web apps, AI-assisted workflows, and data-driven dashboards with React, Java, Python, SQL, and modern backend foundations.'
};

const navItems = ['skills', 'certificates', 'experience', 'projects', 'education', 'contact'];

const heroStats = [
  { value: '8.17', label: 'B.Tech CGPA' },
  { value: '81%', label: 'Diploma score' },
  { value: '3+', label: 'Major projects' }
];

const skills = [
  { title: 'Languages', icon: Code2, items: ['Java', 'SQL', 'C', 'C++', 'Python'] },
  { title: 'Frontend', icon: Sparkles, items: ['HTML', 'CSS', 'React.js'] },
  { title: 'Databases', icon: Database, items: ['MySQL', 'PostgreSQL'] },
  { title: 'Fundamentals', icon: BriefcaseBusiness, items: ['OOP', 'DBMS', 'Operating Systems'] }
];

const skillLogos = {
  Java: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg',
  SQL: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/sqlite/sqlite-original.svg',
  C: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/c/c-original.svg',
  'C++': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg',
  Python: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg',
  HTML: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg',
  CSS: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg',
  'React.js': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',
  MySQL: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg',
  PostgreSQL: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg'
};

const education = [
  {
    school: 'MIT Academy of Engineering, Pune',
    detail: 'Bachelor of Technology, Computer Engineering',
    year: '2024 - 2027',
    score: 'CGPA: 8.17/10'
  },
  {
    school: 'Government Polytechnic Pune',
    detail: 'Diploma in Computer Engineering',
    year: '2021 - 2024',
    score: 'Percentage: 81%'
  },
  {
    school: 'New English School & Junior College, Parner',
    detail: 'SSC',
    year: '2020 - 2021',
    score: 'Percentage: 94.4%'
  }
];

const projects = [
  {
    title: 'AI-Powered Awareness and Record System',
    type: 'AI platform',
    icon: Sparkles,
    stack: ['React.js', 'Node.js', 'PostgreSQL', 'Python'],
    text:
      'Full-stack platform with role-based access, AI-assisted guidance, QR-based records, secure digital profiles, REST APIs, and real-time notification features.',
    accent: 'blue'
  },
  {
    title: 'Smart Traffic and Air Quality Prediction System',
    type: 'Machine learning dashboard',
    icon: Database,
    stack: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'OpenCV', 'YOLO', 'Streamlit'],
    text:
      'Real-time prediction system using machine learning and computer vision, with EDA, vehicle detection, Random Forest, KNN, K-Means, and a monitoring dashboard.',
    accent: 'amber'
  },
  {
    title: 'Secure Data Access in Healthcare System',
    type: 'Healthcare platform',
    icon: Database,
    stack: ['Java', 'Java Swing', 'SQL', 'JDBC', 'MySQL'],
    text:
      'A Java-based healthcare record management system focused on secure patient data access, desktop UI workflows with Java Swing, SQL database operations, JDBC connectivity, and controlled record handling.',
    accent: 'green'
  },
  {
    title: 'Edulink-Docker-AllInOne',
    type: 'Containerized web app',
    icon: Workflow,
    stack: ['Java', 'Spring', 'Hibernate', 'React.js', 'HTML', 'CSS', 'Javascript', 'MySQL'],
    text:
      'A web-based application using Java technologies and React for the frontend, with responsive UI components, API integration, modular architecture, database connectivity, version control, and deployment concepts in a containerized environment.',
    accent: 'blue'
  },
  {
    title: 'Online Pharmacy Store',
    type: 'Featured project',
    icon: Store,
    stack: ['HTML', 'CSS', 'Javascript', 'MySQL', 'Node.js'],
    text:
      'A modern pharmacy storefront concept with medicine browsing, cart flow, prescription upload, category filters, order tracking, and admin-ready inventory patterns.',
    accent: 'amber'
  },
  {
    title: 'Guess the Word Game',
    type: 'Python game',
    icon: Gamepad2,
    stack: ['Python', 'Tkinter'],
    text:
      'A fun and interactive word guessing game built with Python and Tkinter. Players select categories like animals, body parts, colours, fruits, shapes, vegetables, or vehicles, then guess the hidden word while improving vocabulary and memory.',
    accent: 'green'
  }
];

const experience = {
  company: 'Innovatus Technologies',
  role: 'Software Developer Intern',
  period: 'Jun 2023 - Jul 2023',
  bullets: [
    'Developed and maintained a Java and MySQL management application.',
    'Focused on record management, secure data access, JDBC integration, and database operations.',
    'Collaborated with team members to resolve technical issues during development.'
  ]
};

const certifications = [
  {
    name: 'AWS Academy Graduate - Cloud Foundations',
    issuer: 'AWS Academy',
    year: '2024',
    file: '/certificates/aws-cloud-foundations.pdf'
  },
  {
    name: 'CCNA - Introduction to Networks',
    issuer: 'Cisco Networking Academy',
    year: '2024',
    file: '/certificates/ccna-introduction-to-networks.pdf'
  },
  {
    name: 'Full Stack Development Certificate',
    issuer: 'Add your certificate issuer',
    year: '2025',
    file: '/certificates/full-stack-development.pdf'
  }
];

function HeroModel() {
  const group = useRef();
  const orbit = useRef();
  const cubeA = useRef();
  const cubeB = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    group.current.rotation.y = Math.sin(t * 0.28) * 0.24;
    group.current.rotation.x = Math.sin(t * 0.22) * 0.08;
    group.current.position.y = Math.sin(t * 0.7) * 0.1;
    orbit.current.rotation.y = t * 0.42;
    orbit.current.rotation.z = Math.sin(t * 0.35) * 0.28;
    cubeA.current.rotation.x = t * 0.85;
    cubeA.current.rotation.y = t * 0.55;
    cubeB.current.rotation.x = -t * 0.65;
    cubeB.current.rotation.z = t * 0.75;
  });

  return (
    <group ref={group}>
      <Float speed={1.65} rotationIntensity={0.28} floatIntensity={0.85}>
        <mesh position={[0, -0.18, 0]} rotation={[-0.2, 0, 0]} castShadow>
          <boxGeometry args={[2.9, 1.72, 0.12]} />
          <meshStandardMaterial color="#101827" metalness={0.55} roughness={0.22} />
        </mesh>
        <mesh position={[0, -0.12, 0.095]} rotation={[-0.2, 0, 0]}>
          <boxGeometry args={[2.38, 1.22, 0.04]} />
          <meshStandardMaterial color="#07111f" emissive="#0f172a" emissiveIntensity={0.5} />
        </mesh>
        <mesh position={[-0.62, 0.18, 0.15]}>
          <boxGeometry args={[0.82, 0.055, 0.055]} />
          <meshStandardMaterial color="#34d399" emissive="#34d399" emissiveIntensity={0.85} />
        </mesh>
        <mesh position={[-0.48, -0.02, 0.15]}>
          <boxGeometry args={[0.54, 0.055, 0.055]} />
          <meshStandardMaterial color="#34d399" emissive="#34d399" emissiveIntensity={0.85} />
        </mesh>
        <mesh position={[-0.72, -0.22, 0.15]}>
          <boxGeometry args={[0.38, 0.055, 0.055]} />
          <meshStandardMaterial color="#34d399" emissive="#34d399" emissiveIntensity={0.85} />
        </mesh>
        <mesh position={[0.56, 0.16, 0.15]}>
          <boxGeometry args={[0.66, 0.12, 0.055]} />
          <meshStandardMaterial color="#f59e0b" emissive="#f59e0b" emissiveIntensity={0.55} />
        </mesh>
        <mesh position={[0.56, -0.08, 0.15]}>
          <boxGeometry args={[0.66, 0.12, 0.055]} />
          <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={0.58} />
        </mesh>
        <mesh position={[0.56, -0.32, 0.15]}>
          <boxGeometry args={[0.66, 0.12, 0.055]} />
          <meshStandardMaterial color="#22c55e" emissive="#22c55e" emissiveIntensity={0.5} />
        </mesh>
        <mesh position={[0, -1.02, -0.1]} rotation={[0.22, 0, 0]} receiveShadow>
          <boxGeometry args={[2.6, 0.22, 0.82]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.35} roughness={0.26} />
        </mesh>
        <mesh position={[0, -0.88, 0.33]} rotation={[0.22, 0, 0]}>
          <boxGeometry args={[0.78, 0.035, 0.36]} />
          <meshStandardMaterial color="#475569" metalness={0.2} roughness={0.35} />
        </mesh>
        <group ref={orbit}>
          <mesh ref={cubeA} position={[1.72, 0.38, 0.18]}>
            <octahedronGeometry args={[0.22, 0]} />
            <meshStandardMaterial color="#f97316" emissive="#f97316" emissiveIntensity={0.35} />
          </mesh>
          <mesh ref={cubeB} position={[-1.62, 0.55, -0.12]}>
            <icosahedronGeometry args={[0.18, 0]} />
            <meshStandardMaterial color="#22c55e" emissive="#22c55e" emissiveIntensity={0.35} />
          </mesh>
          <mesh position={[0, 0.05, -0.08]}>
            <torusGeometry args={[1.9, 0.012, 12, 128]} />
            <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={0.55} />
          </mesh>
        </group>
      </Float>
    </group>
  );
}

function Scene() {
  return (
    <Canvas camera={{ position: [0, 0, 5.4], fov: 44 }} shadows>
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 5, 6]} intensity={1.6} castShadow />
      <pointLight position={[-3, -2, 3]} color="#00d4ff" intensity={2.1} />
      <pointLight position={[3, 1, 2]} color="#a855f7" intensity={1.6} />
      <Stars radius={80} depth={30} count={1100} factor={3} saturation={0} fade speed={0.45} />
      <Suspense fallback={null}>
        <HeroModel />
      </Suspense>
      <OrbitControls enableZoom={false} enablePan={false} minPolarAngle={1.1} maxPolarAngle={2.05} />
    </Canvas>
  );
}

const Section = memo(function Section({ id, eyebrow, title, children }) {
  return (
    <section id={id} className="section">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.55 }}
      >
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        {children}
      </motion.div>
    </section>
  );
});

function useTypewriterText(text) {
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const isComplete = displayText === text && !isDeleting;
    const isEmpty = displayText === '' && isDeleting;
    const delay = isComplete ? 1500 : isEmpty ? 450 : isDeleting ? 24 : 42;

    const timer = window.setTimeout(() => {
      if (isComplete) {
        setIsDeleting(true);
        return;
      }

      if (isEmpty) {
        setIsDeleting(false);
        return;
      }

      setDisplayText((currentText) => {
        const nextLength = isDeleting ? currentText.length - 1 : currentText.length + 1;
        return text.slice(0, Math.max(0, nextLength));
      });
    }, delay);

    return () => window.clearTimeout(timer);
  }, [displayText, isDeleting, text]);

  return displayText;
}

function Certificates() {
  const [activeCertificate, setActiveCertificate] = useState(certifications[0]);

  return (
    <Section id="certificates" eyebrow="Certificates" title="Credentials and achievements">
      <div className="certificate-board">
        <div className="certificate-list">
          {certifications.map((certificate) => {
            const isActive = activeCertificate.name === certificate.name;

            return (
              <button
                className={isActive ? 'certificate-name active' : 'certificate-name'}
                key={certificate.name}
                type="button"
                onClick={() => setActiveCertificate(certificate)}
              >
                <Award size={20} />
                <span>{certificate.name}</span>
              </button>
            );
          })}
        </div>

        <div className="certificate-preview" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.article
              key={activeCertificate.name}
              initial={{ opacity: 0, y: 22, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.96 }}
              transition={{ duration: 0.34, ease: 'easeOut' }}
            >
              <div className="certificate-icon">
                <FileBadge size={34} />
              </div>
              <p>{activeCertificate.year}</p>
              <h3>{activeCertificate.name}</h3>
              <span>{activeCertificate.issuer}</span>
              <a className="certificate-open" href={activeCertificate.file} target="_blank" rel="noreferrer">
                Open certificate <ExternalLink size={18} />
              </a>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const links = useMemo(
    () =>
      navItems.map((item) => (
        <a key={item} href={`#${item}`} onClick={() => setOpen(false)}>
          {item}
        </a>
      )),
    []
  );

  return (
    <header className="site-header">
      <a className="brand" href="#top">PS</a>
      <nav className={open ? 'nav open' : 'nav'}>
        {links}
        <a href={profile.resume} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>
          resume
        </a>
      </nav>
      <button className="icon-button menu-button" type="button" onClick={() => setOpen((value) => !value)} aria-label="Toggle navigation">
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>
    </header>
  );
}

function App() {
  const typedSummary = useTypewriterText(profile.summary);

  return (
    <main id="top">
      <Header />
      <section className="hero">
        <div className="hero-copy">
          <motion.p className="eyebrow" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>
            Portfolio
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            {profile.name}
          </motion.h1>
          <motion.p className="hero-summary" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            {typedSummary}
            <span className="type-cursor" aria-hidden="true" />
          </motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <a className="primary-action" href="#projects">
              View projects <ArrowUpRight size={18} />
            </a>
            <a className="secondary-action" href={`mailto:${profile.email}`}>
              Contact me
            </a>
            <a className="secondary-action" href={profile.resume} target="_blank" rel="noreferrer">
              Resume <FileBadge size={18} />
            </a>
          </motion.div>
          <motion.div className="hero-stats" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            {heroStats.map((item) => (
              <div key={item.label}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
        <div className="hero-stage" aria-label="Interactive 3D developer workstation model">
          <Scene />
        </div>
      </section>

      <Section id="skills" eyebrow="Toolkit" title="Skills built for useful products">
        <div className="skill-grid">
          {skills.map(({ title, icon: Icon, items }) => (
            <article className="skill-card" key={title}>
              <Icon size={24} />
              <h3>{title}</h3>
              <div className="pill-row">
                {items.map((item) => (
                  <span key={item}>
                    {skillLogos[item] && <img src={skillLogos[item]} alt="" loading="lazy" />}
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Certificates />

      <Section id="experience" eyebrow="Experience" title="Software engineering foundation">
        <article className="experience-panel">
          <div>
            <p>{experience.period}</p>
            <h3>{experience.role}</h3>
            <strong>{experience.company}</strong>
          </div>
          <ul>
            {experience.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
          </ul>
        </article>
      </Section>

      <Section id="projects" eyebrow="Selected work" title="Projects with product thinking">
        <div className="project-grid">
          {projects.map(({ title, type, icon: Icon, stack, text, accent }, index) => (
            <motion.article
              className={`project-card ${accent}`}
              key={title}
              initial={{ opacity: 0, y: 34, rotateX: 8 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.55, delay: index * 0.08, ease: 'easeOut' }}
            >
              <div className="project-top">
                <Icon size={27} />
                <span>{type}</span>
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
              <div className="stack">
                {stack.map((item) => <span key={item}>{item}</span>)}
              </div>
            </motion.article>
          ))}
        </div>
      </Section>

      <Section id="education" eyebrow="Learning path" title="Education">
        <div className="timeline">
          {education.map((item, index) => (
            <motion.article
              className="timeline-item"
              key={item.school}
              initial={{ opacity: 0, x: index % 2 === 0 ? -28 : 28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.48, delay: index * 0.09, ease: 'easeOut' }}
            >
              <GraduationCap size={22} />
              <div>
                <p>{item.year}</p>
                <h3>{item.school}</h3>
                <span>{item.detail} / {item.score}</span>
              </div>
            </motion.article>
          ))}
        </div>
      </Section>

      <Section id="contact" eyebrow="Contact" title="Let's build the next useful thing">
        <div className="contact-panel">
          {[
            { href: `mailto:${profile.email}`, icon: Mail, label: profile.email },
            { href: `tel:${profile.phone}`, icon: Phone, label: profile.phone },
            { href: profile.linkedin, icon: Linkedin, label: 'LinkedIn', external: true },
            { href: profile.github, icon: Github, label: 'GitHub', external: true }
          ].map(({ href, icon: Icon, label, external }, index) => (
            <motion.a
              href={href}
              key={label}
              target={external ? '_blank' : undefined}
              rel={external ? 'noreferrer' : undefined}
              initial={{ opacity: 0, y: 22, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.42, delay: index * 0.07, ease: 'easeOut' }}
            >
              <Icon size={20} /> {label}
            </motion.a>
          ))}
        </div>
      </Section>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
