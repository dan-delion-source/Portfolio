import { projects, projectUrl } from './content';

export default function ProjectGallery() {
  return <section id="projects" aria-labelledby="projects-title">
    <small>~/projects</small>
    <h2 id="projects-title">Projects</h2>
    <div className="cards">
      {projects.map(p=><div className={'card'+(p === projects[0]?' featured-project':'')} key={p.repo}>
        {p.image && <img loading="lazy" decoding="async" alt={p.name+' preview'} src={'/projects/'+p.image+'.png'}/>}
        <div><small>{p.category}</small><h3><a href={projectUrl(p)}>{p.name}</a></h3><p>{p.description}</p>
          <span className="project-links">
            {p.liveUrl && <a href={p.liveUrl} aria-label={'Open live site for '+p.name}>Live site ↗</a>}
            <a href={projectUrl(p)} aria-label={'View source for '+p.name}>Source ↗</a>
          </span>
        </div>
      </div>)}
    </div>
  </section>;
}
