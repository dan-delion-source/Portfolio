import snapshot from './github-projects.json';
import stack from './stack.json';
export const linkedin = 'https://linkedin.com/in/daniel-hneturopui-693329342';
export const resume = '/Daniel-Hneturopui-Resume.pdf';
export const github = 'https://github.com/dan-delion-source';
export const email = 'danhneturopui@gmail.com';
export const about = 'I’m Daniel Hneturopui, a developer who enjoys Linux, cybersecurity, and figuring out how things work. I learn best by experimenting, especially when something behaves differently than I expected. That curiosity is what keeps me coming back to a project long after I’ve answered the question that got me started.';
export const experience = {role:'Cybersecurity Intern',company:'CynuxEra',period:'May – July 2026',detail:'Built a cloud security dashboard to monitor AWS resources and visualize security events in a local environment powered by LocalStack.'};
export const skills = Array.from(new Set([...stack.map(tool => tool.name), 'Linux', 'Networking', 'LocalStack', 'TypeScript']));
type Project = {name:string; repo:string; category:string; description:string; image?:string; liveUrl?:string; url?:string};
const curated: Project[] = [
 {name:'Zombie Network Simulation',repo:'Zombie-Network-Simulation', liveUrl:'https://zombie-network-simulation.vercel.app/',image:'ZombieNetwork',category:'Network security',description:'Watch a simulated infection move through a network and explore how its topology changes the spread.'},
 {name:'Minecraft Seed Map',repo:'Minecraft-Seed-Map', liveUrl:'https://minecraft-seed-map.vercel.app/',image:'Minecraft',category:'Map engine',description:'Explore biomes and structures across three dimensions with a React map powered by the Cubiomes C library.'},
 {name:'TECHRADAR',repo:'TECHRADAR',image:'TechRadar',category:'Web intelligence',description:'Explore the technology behind a website through DNS records and application fingerprints.'}
,
 {name:'GitYoink',repo:'GitYoink',image:'GitYoink',category:'Terminal utility',description:'Pick individual files from a GitHub repository and download them from the command line.'},
 {name:'Diamond Rush',repo:'Diamond-Rush-Web-APP-Revival-', liveUrl:'https://diamond-rush-web-app-revival.vercel.app/',image:'DiamondRush',category:'Game preservation',description:'A browser revival of the classic J2ME puzzle game.'},
 {name:'Phishing URL Detection',repo:'AI-Based-Phishing-URL-Detection-System',image:'Phishing',category:'Machine learning',description:'A Python project that uses machine learning to classify potentially malicious URLs.'},
 {name:'Nyae',repo:'Cat-Fished-Scanner', liveUrl:'https://facialscanner.vercel.app/',image:'facialscanner',category:'Interactive camera',description:'A mock biometric scanner turns a sequence of poses into a playful cat video.'},
 {"name": "Simple Weather Forecast", "repo": "Simple-Weather-Forcast", liveUrl:'https://simple-weather-forcast.vercel.app/', "category": "Weather", "description": "A JavaScript weather app for checking current conditions.", "image": "Weather"},
 {"name": "YouTube Downloader", "repo": "Youtube-Downloader", "category": "Media tools", "description": "Download video or audio with yt-dlp and FFmpeg.", "image": "Youtube"},
 {"name": "Security+ Practice Room", "image": "security-plus-practice-room", "repo": "MockTest-Security-", "liveUrl": "https://mocktest-ten-sage.vercel.app/", "category": "Exam preparation", "description": "Practice question sets with saved progress, flagged answers, and explanations."},
 {"name": "Operation Ghost Checkout", "repo": "OperationGhostCheckout", "category": "Digital forensics", "description": "A story-driven workspace for investigating a fictional insider threat."},
 {"name": "Universal Video Downloader", "image": "Universal Video Downloader", "repo": "Universal-video-downloader", "category": "Local applications", "description": "Find videos on a webpage and choose the quality from a local Preact interface."},
 {"name": "Wazuh SOC Lab", "repo": "SOC-Lab", "category": "Security monitoring", "description": "A VMware lab for exploring endpoint events and alert investigation with Wazuh."},
 {"name": "WeakWeb", "image": "weakweb", "repo": "Weakweb", "category": "Security education", "description": "A fictional storefront built for local web security coursework."},
 {"name": "DotFiles", "repo": "DotFiles", "category": "Linux desktop", "description": "Configuration files for a customized Linux desktop."},
 {"name": "VibeShield", "image": "Vibeshield", "repo": "vibeshield", "category": "Code review", "description": "A Python scanner and React dashboard for reviewing potential security findings."},
 {"name": "Dan Portfolio", "repo": "Dan-Portfolio", liveUrl:'https://dan-portfolio-ten-phi.vercel.app/', "category": "Web development", "description": "The previous version of my personal portfolio."},
 {"name": "Cloud Security Monitoring", "repo": "Cloud-Security-Monitoring", "category": "Internship", "description": "A dashboard for monitoring cloud resources and security events.", "url": "https://github.com/Cynux-Era-LLP/Cloud-Security-Monitoring"}
];

const known = new Set(curated.filter(project => !project.url).map(project => project.repo.toLowerCase()));
const excludedRepos = new Set(["arch-hyprland-installation", "guide-to-ctf-s", "wallpapers", "dan-delion-source"]);
const additionalProjects = (snapshot as Project[]).filter(project => !known.has(project.repo.toLowerCase()));
export const projects = [...curated, ...additionalProjects]
  .filter(project => !excludedRepos.has(project.repo.toLowerCase()))
  .sort((a, b) => Number(Boolean(b.image)) - Number(Boolean(a.image)));
export const projectUrl = (project: Project) => project.url ?? github + '/' + project.repo;

export const writing = [
  {
    slug: 'arch-hyprland',
    title: 'Arch + Hyprland Installation Guide',
    description: 'A step-by-step guide to installing Arch Linux with Hyprland.',
    url: 'https://arch-hyprland-installation.vercel.app/',
  },
  {
    slug: 'beginner-ctfs',
    title: 'A Beginner’s Guide to CTFs',
    description: 'An introduction to capture-the-flag challenges for first-time players.',
    url: 'https://guide-to-ctf-s.vercel.app/',
  },
];

export const tryHackMe = 'https://tryhackme.com/p/danhneturopui';
export const certifications = [
    {
        name: "Security+",
        image: "/certifications/security-plus.png",
        issuer: "CompTIA",
        year: "2026",
    },
    {
        name: "Ethical Hacking Essentials",
        image: "/certifications/EHE.png",
        issuer: "EC-Council",
        year: "2026",
    },
    {
        name: "Google Cybersecurity Professional",
        image: "/certifications/Google Cert.png",
        issuer: "Google",
        year: "2026",
    },
    {
        name: "Practical Security Fundamentals",
        image: "/certifications/Practical security.png",
        issuer: "TCM",
        year: "2026",
    },
    {
        name: "Linux 100: Fundamentals",
        issuer: "TCM",
        year: "2025",
    },
    {
        name: "Cisco Certified Support Technician Cybersecurity",
        image: "/certifications/CCST.png",
        issuer: "Cisco",
        year: "2025",
    },
    {
        name: "Java Programming Fundamentals",
        issuer: "Infosys",
        year: "2025",
    },
    {
        name: "Google AI",
        issuer: "Google",
        year: "2026",
        image: "/certifications/Google AI.png",
    },
    {
        name: "Mobile Development with Android",
        issuer: "Infosys",
        year: "2026",
        image: "/certifications/Mobile application.png",
    },
];
