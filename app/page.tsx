import ProjectGallery from './ProjectGallery';
import AsciiBackdrop from './AsciiBackdrop';
import Certifications from './Certifications';
import Writing from './Writing';
import {about,email,experience,github,linkedin,resume,tryHackMe} from './content';
import TechStack from './TechStack';
const workspace = String.raw`
                 _________________________________
                / _____________________________ /|
               / /                            / /|
              / /   dan@linux:~               / / |
             / /                             / /  |
            / /     $ whoami                / /   |
           / /      daniel                 / /    |
          / /      $ _                    / /    /
         / /_____________________________/ /    /
        /_________________________________/    /
        |  o                            • |   /
        |_________________________________|  /
                   |         |             |/
                ___|_________|___
               /________________/|
       _______/________________/ |_________
      / [] [] [] [] [] [] [] [] [] [] []  /|
     / [] [] [] [] [] [] [] [] [] [] []  / /
    / [] [] [] [____________] [] [] []  / /
   /__________________________________/ /
   |__________________________________|/
`;
export default function Home(){return <main className="portfolio"><AsciiBackdrop/><a className="skip-link" href="#projects">Skip to projects</a><header><a className="brand" href="/"><img className="brand-mark" src="/daniel-mark.png" width="36" height="36" alt=""/>dan<span>@</span>linux</a><nav><a href="#projects">Projects</a><a href="#experience">Experience</a><a href="#writing">Writing</a><a href="#contact">Contact</a><a className="shellLink" href="/terminal/">❯ WorkStation</a></nav></header><section className="hero"><div><small>~/home/daniel</small><h1>Hey, I’m <em>Daniel.</em></h1><p>{about}</p><div className="actions"><a className="button" href="#projects">View projects ↓</a><a href="/terminal/">Open WorkStation ↗</a><a href={resume} target="_blank" rel="noopener noreferrer" aria-label="View résumé (opens in a new tab)">View résumé ↗</a></div></div><a className="workspace-launch" href="/terminal/" aria-label="Enter Daniel’s WorkStation"><pre className="art" aria-hidden="true">{workspace}</pre></a></section><ProjectGallery/><section id="experience"><small>~/experience</small><h2>Experience</h2><article><small>{experience.period}</small><h3>{experience.role} · {experience.company}</h3><p>{experience.detail}</p><a href="https://github.com/Cynux-Era-LLP/Cloud-Security-Monitoring">Cloud security monitoring ↗</a></article></section><TechStack/><Writing/><Certifications/><footer id="contact"><h2>Get in touch</h2><a href={'mailto:'+email}>{email} ↗</a> · <a href={github}>GitHub ↗</a> · <a href={linkedin}>LinkedIn ↗</a> · <a href={tryHackMe}>TryHackMe ↗</a></footer></main>}
