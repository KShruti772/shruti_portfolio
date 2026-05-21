import {
  Activity,
  BarChart3,
  Bot,
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  Figma,
  Flame,
  Github,
  GitPullRequest,
  Globe2,
  Headphones,
  Layers3,
  MonitorSmartphone,
  Rocket,
  ShieldAlert,
  Sparkles,
  Terminal,
  UsersRound,
  Wind,
} from 'lucide-react';

export const subtitles = [
  'Generative AI Enthusiast',
  'Full Stack Developer',
  'Hackathon Builder',
  'Student Innovator',
];

export const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export const skills = [
  { name: 'React', level: 88, icon: Code2 },
  { name: 'JavaScript', level: 84, icon: Terminal },
  { name: 'C', level: 78, icon: Cpu },
  { name: 'C++', level: 76, icon: Cpu },
  { name: 'C#', level: 72, icon: Layers3 },
  { name: 'HTML', level: 90, icon: Globe2 },
  { name: 'CSS', level: 86, icon: MonitorSmartphone },
  { name: 'Tailwind CSS', level: 82, icon: Wind },
  { name: 'Firebase', level: 74, icon: Database },
  { name: 'AI Tools', level: 85, icon: BrainCircuit },
  { name: 'GitHub', level: 80, icon: Github },
  { name: 'Vite', level: 82, icon: Flame },
];

export const projects = [
  {
    title: 'WhisperNet',
    category: 'AI / Machine Learning / Sound Analysis',
    description:
      'AI-powered sound fault detection system that analyzes audio patterns to identify anomalies and detect machine faults intelligently.',
    icon: Headphones,
    stack: ['Python', 'Streamlit', 'Machine Learning', 'Audio Processing', 'AI'],
    github: 'https://github.com/KShruti772/ai-sound-fault-detection',
    demo: 'https://ai-sound-fault-detection-xxxxx.streamlit.app',
    projectType: 'Solo Project',
    featured: true,
    filters: ['AI/ML'],
    gradient: 'from-cyan-400 via-blue-500 to-violet-500',
  },
  {
    title: 'ResQNet',
    category: 'Emergency Response Platform',
    description:
      'Smart disaster management and emergency response platform designed to improve coordination, communication, and public safety during emergencies.',
    icon: ShieldAlert,
    stack: ['React', 'Firebase', 'Realtime Database', 'AI', 'Web App'],
    github: 'https://github.com/KShruti772/ResQNet',
    demo: 'https://resqnet-ba073.web.app/user-dashboard',
    projectType: 'Solo Project',
    featured: true,
    filters: ['Web Apps', 'AI/ML', 'Social Impact'],
    gradient: 'from-rose-400 via-fuchsia-500 to-cyan-400',
  },
  {
    title: 'AI Interview Simulator',
    category: 'AI Career Assistant',
    description:
      'AI-powered interview simulator that helps users practice technical and HR interviews with intelligent conversational feedback.',
    icon: Bot,
    stack: ['Python', 'Streamlit', 'Generative AI', 'NLP', 'Machine Learning'],
    github: 'https://github.com/KShruti772/ai-interview-simulator',
    demo: 'https://ai-interview-simulator-hxutswqwzzp2udny5llrgk.streamlit.app/',
    projectType: 'Solo Project',
    featured: true,
    filters: ['AI/ML'],
    gradient: 'from-violet-400 via-purple-500 to-cyan-400',
  },
  {
    title: 'Digital Grievance System',
    category: 'Social Impact Platform',
    description:
      'Collaborative hackathon project built with teammates to streamline digital complaint management, grievance tracking, and issue resolution using modern web technologies.',
    icon: UsersRound,
    stack: ['React', 'Firebase', 'Tailwind CSS', 'JavaScript', 'Web Development'],
    github: 'https://github.com/KShruti772/digital-grievance-system',
    projectType: '🏆 Hackathon Team Project',
    collaborationType: 'Hackathon Collaboration',
    collaboration: true,
    collaborationBadges: ['Collaborative Build', 'Hackathon Project'],
    hoverNote: 'Built with teammates during hackathon',
    contributions: [
      'Frontend Development',
      'UI/UX Design',
      'Firebase Integration',
      'Dashboard Features',
      'Project Coordination',
    ],
    featured: false,
    filters: ['Web Apps', 'Social Impact', 'Team Project'],
    gradient: 'from-teal-300 via-sky-500 to-violet-500',
  },
  {
    title: 'Tesla Stock Prediction',
    category: 'Data Science / AI',
    description:
      'Machine learning-based Tesla stock market prediction project using data analysis and predictive modeling techniques.',
    icon: Activity,
    stack: ['Python', 'Machine Learning', 'Data Science', 'Pandas', 'Visualization'],
    github: 'https://github.com/KShruti772/tesla-stock-prediction',
    projectType: 'Solo Project',
    featured: false,
    filters: ['Data Science', 'AI/ML'],
    gradient: 'from-red-400 via-fuchsia-500 to-violet-600',
  },
  {
    title: 'PhonePe Transaction Insights',
    category: 'Data Analytics Dashboard',
    description:
      'Interactive analytics dashboard for visualizing and understanding PhonePe transaction trends and insights.',
    icon: BarChart3,
    stack: ['Python', 'Data Visualization', 'Analytics', 'Dashboard'],
    github: 'https://github.com/KShruti772/PhonePe-Transaction-Insights',
    projectType: 'Solo Project',
    featured: false,
    filters: ['Data Science'],
    gradient: 'from-indigo-400 via-purple-500 to-cyan-500',
  },
];

export const achievements = [
  {
    title: 'Generative AI Workshop Participation',
    description:
      'Hands-on learning across prompt design, AI tools, chatbot workflows, and practical student innovation.',
    icon: Sparkles,
  },
  {
    title: 'Hackathon Participation',
    description:
      'Built fast, collaborative prototypes around smart city systems, emergency response, and social impact.',
    icon: Rocket,
  },
  {
    title: 'Continuous Learning Journey',
    description:
      'Exploring C, C++, C#, React, Firebase, and modern AI tooling through projects and experimentation.',
    icon: GitPullRequest,
  },
  {
    title: 'Real-World Solutions',
    description:
      'Focused on technology that improves public safety, civic systems, and everyday problem solving.',
    icon: Figma,
  },
];

export const socialLinks = {
  email: 'shrutikondabathula@gmail.com',
  linkedin: 'https://www.linkedin.com/in/shruti-kondabathula-1a2a242b8',
  github: 'https://github.com/KShruti772',
  instagram: 'https://www.instagram.com/_shrutii.019/',
};
