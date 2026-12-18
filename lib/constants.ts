import {
  Award,
  BookOpen,
  Bot,
  BrainCircuit,
  Briefcase,
  Code2,
  DatabaseZap,
  Globe,
  GraduationCap,
  Mail,
  Network,
  Phone,
  Rocket,
  ShieldCheck,
  Terminal,
  Trophy,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/brand-icons";

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "My Clients", href: "#clients" },
  { label: "Services", href: "#services" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const profile = {
  name: "Mr.Uday Payghon",
  email: "udaypayghon@gmail.com",
  phone: "+91 9373117712",
  institution: "Govt. Poly Ambad",
  website: "https://www.cyberuday.com",
  githubUrl: "https://github.com/uday-payghon/",
  linkedinUrl: "https://www.linkedin.com",
  leetcodeUrl: "https://leetcode.com",
  tagline: "App, Web & Cyber Security Developer",
};

export const contactChannels = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  { label: "Phone", value: profile.phone, href: "tel:+919373117712", icon: Phone },
  { label: "Portfolio", value: "cyberuday.com", href: profile.website, icon: Globe },
];

export const skills = [
  { name: "Ethical Hacker", icon: ShieldCheck },
  { name: "Web-App Developer", icon: Code2 },
  { name: "Java / C++", icon: Terminal },
  { name: "Firebase", icon: DatabaseZap },
  { name: "AI Analysis", icon: BrainCircuit },
  { name: "VAPT", icon: Network },
  { name: "Automation", icon: Bot },
  { name: "Web Apps", icon: Rocket },
];

export const skillCategories = [
  {
    title: "Programming",
    icon: Terminal,
    tags: ["C/C++", "Java", "Shell Script", "Python"],
  },
  {
    title: "Front End",
    icon: Code2,
    tags: ["HTML", "CSS", "React/Js"],
  },
  {
    title: "Back End & Data Tools",
    icon: DatabaseZap,
    tags: ["Firebase", "SQL", "PHP", "SpringBoot", "Wireshark", "Burpsuite"],
  },
  {
    title: "Other Skills & Tools",
    icon: ShieldCheck,
    tags: [
      "DSA",
      "Jira",
      "Cyber Security",
      "AI",
      "Git/GitHub",
      "Flutter & Android",
    ],
  },
];

export const projects = [
  {
    title: "Smart Traffic Management System",
    eyebrow: "Client Project",
    clientName: "Mrs. Varsha Ekhande",
    description:
      "A delivered traffic control dashboard for monitoring roads, signals, incidents, alerts, and emergency status through a clean web interface.",
    image: "/projects/smart-traffic-live.png",
    proofImage: "/proofs/varsha-proof.png",
    stack: ["React", "Firebase Hosting", "Dashboard UI", "Traffic Analytics"],
    bullets: [
      "Built as a real client delivery with live deployment on Firebase.",
      "Uses operational dashboard cards, traffic status panels, and control-center navigation.",
    ],
    liveUrl: "https://smart-traffics-management.web.app/",
  },
  {
    title: "UPI Fraud Detection System",
    eyebrow: "Client Project",
    clientName: "Mr. Arun Kamble",
    description:
      "A web-based UPI fraud detection platform designed around authentication, admin access, and fraud-prevention workflows.",
    image: "/projects/upi-fraud-live.png",
    stack: ["React", "Firebase Hosting", "Machine Learning", "Security Workflow"],
    bullets: [
      "Delivered for a client requirement around UPI fraud detection and prevention.",
      "Includes a hosted login surface and admin access flow for the project system.",
    ],
    liveUrl: "https://ai-uip-fraud-detection.web.app/",
  },
  {
    title: "Mitray Energy Solutions Website",
    eyebrow: "Client Website",
    clientName: "Mitray Energy Solutions Pvt. Ltd.",
    description:
      "A delivered company website for Mitray Energy Solutions with service navigation, solar-energy positioning, and business contact flows.",
    image: "/projects/mitray-energy-live.png",
    stack: ["HTML", "CSS", "JavaScript", "Responsive Website"],
    bullets: [
      "Built as a client-facing business website for renewable and solar-energy services.",
      "Includes service pages, project sections, contact paths, and brand-focused landing content.",
    ],
    liveUrl: "https://www.mitrayenergysolutions.com/",
  },
];

export const timeline = [
  {
    label: "Google — Cyber Security Intern (VAPT)",
    period: "June 2024 – July 2024",
    location: "Mumbai",
    icon: ShieldCheck,
    description:
      "Contributed to the VAPT Gemini AI project, researching and testing Gemini AI for security vulnerabilities and real-world attack patterns.",
    bullets: [
      "Discovered Cross-Site Scripting (XSS) vulnerabilities in Google and Yatra.",
      "Documented reproducible attack paths and practical remediation notes.",
    ],
  },
  {
    label: "MSPL — App Developer Trainee",
    period: "June 2023 – July 2023",
    location: "Amravati (Remote)",
    icon: Briefcase,
    description:
      "Worked with Mountreach Solution Pvt. Ltd. on production Android app UI and onboarding workflows.",
    bullets: [
      "Built the home screen UI for an enterprise ship-management app.",
      "Created splash activity and animation flows serving 1,000+ employees.",
    ],
  },
  {
    label: "RESPL & MESPL — Team Lead & Security Dev Intern",
    period: "Internship • Freelance",
    location: "Nashik (Remote)",
    icon: Briefcase,
    description:
      "Led website delivery and security testing for Mitray Energy Solutions Pvt. Ltd. in collaboration with RESPL.",
    bullets: [
      "Built and shipped the company website for Mitray Energy Solutions Pvt. Ltd.",
      "Led a team of 4 members, deployed on Hostinger, and ran security testing.",
    ],
  },
  {
    label: "B.Tech Computer Science",
    period: "2024 – Present",
    location: "SITRC, Nashik",
    icon: GraduationCap,
    description:
      "Pursuing a Bachelor of Technology in Computer Science at Sandip Institute of Technology and Research Centre, Nashik.",
    bullets: [
      "Focused on computer science fundamentals, full-stack engineering, and applied security.",
    ],
  },
];

export const education = [
  {
    title: "Bachelor in Technology",
    meta: "Computer Science",
    place: "Sandip Institute of Technology and Research Centre, Nashik",
    period: "2024 - Present",
    score: "8.5+ CGPA",
  },
  {
    title: "Diploma in Information Technology",
    meta: "Information Technology",
    place: "Government Polytechnic, Ambad",
    period: "Passed: 2024",
    score: "86.81%",
  },
  {
    title: "High School (10th)",
    meta: "Secondary Education",
    place: "Swami Vivekenand English School, Shivna",
    period: "Passed: 2021",
    score: "88%",
  },
];

export const coursework = [
  "Ethical Hacking from beginner to advanced through Cisco NetAcad",
  "Jira and Agile with Atlassian",
  "Artificial Intelligence and Machine Learning",
  "Blockchain fundamentals",
];

export const collegeCoursework = [
  "OS (Linux Dept)",
  "DBMS",
  "System Design (basic)",
  "Computer Networks",
];

export const achievements = [
  "Discovered cross-site scripting (XSS) vulnerabilities in Google and Yatra.",
  "Secured 1st Rank in Idea Pitch Competition 2026 (National Level TechFest) and earned an internship offer from Sumago Infotech.",
  "Secured 2nd Rank in TechnoByte TechFest CTF 2024.",
  "Secured 2nd Rank in National Level TechFest at SITRC Mechanical Department.",
  "Contributed to the Bachelor Helper's App on Google Play Store.",
  "Recognized on Google Hall of Fame and Yatra Hall of Fame.",
  "Solved 400+ algorithmic problems on LeetCode.",
  "Reached the Top 20 teams in HackCBS.",
  "Selected for Hack-The-Crisis-In-India from thousands of applicants.",
];

export const responsibilities = [
  "Team Lead & Deployment — delivered the Mitray Energy Solutions Pvt. Ltd. website as a freelance web developer.",
  "Tested multiple modules with the Google red team while researching Gemini AI security.",
  "Handled QA testing and Home Activity UI/UX for Mountreach Solution's mobile app.",
  "Admin and mentor for 4,000+ students at Sign2Tech and Techtalk or More Community.",
  "Conducted workshops on ethical hacking, web development, and competitive programming.",
];

export const interests = ["Cyber Security", "Chess", "Volleyball", "PUBG Mobile", "Exploring Travel"];

export const credentialCards = [
  { title: "Education", icon: GraduationCap },
  { title: "Coursework", icon: BookOpen },
  { title: "Achievements", icon: Trophy },
  { title: "Responsibility", icon: Award },
];

export const socials = [
  { label: "GitHub", href: profile.githubUrl, icon: GitHubIcon },
  { label: "LinkedIn", href: profile.linkedinUrl, icon: LinkedInIcon },
  { label: "Website", href: profile.website, icon: Globe },
];

