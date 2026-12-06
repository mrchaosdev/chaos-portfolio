import Image from "next/image";
import { ArrowUpRight, Github, ArrowRight } from "lucide-react";
import { web2Projects, web3Projects, contactLinks } from "@/components/data";

export default function SelectedWork({ web3 }: { web3: boolean }) {
  const projects = web3 ? web3Projects : web2Projects;
  return (
    <section className={`selected-work wrap section-space ${web3 ? "web3-work" : "web2-work"}`} id="work">
      <div className="section-eyebrow"><span>{web3 ? "WEB3" : "WEB2"}</span><span>PUBLIC REPOS</span></div>
      <div className="studio-section-heading">
        <h2>{web3 ? "Four onchain builds." : "Three product builds."}</h2>
        <p>{web3 ? "Payments, wallet research, an address observer, and an Arc testnet ecosystem. Source is public." : "A task app, a component library, and a browser game. Source is public."}</p>
      </div>
      <div className="project-collection">
        {projects.map((project,i)=>(
          <article className={`project-story ${i===0?"project-spotlight":""}`} key={project.name}>
            <a className="project-screen" href={project.live} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} live project`}>
              <div className="project-browser" aria-hidden="true"><span className="browser-dots"><i/><i/><i/></span><span>{new URL(project.live).hostname}</span><ArrowUpRight size={14}/></div>
              <div className="project-capture"><Image src={project.image} alt={project.imageAlt} width={1440} height={1000} sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 680px"/><span className="project-visit">Open project <ArrowUpRight size={18}/></span></div>
            </a>
            <div className="project-story-body">
              <div className="project-kicker"><span>{project.type}</span><span>/{project.index}</span></div>
              <h3><a href={project.live} target="_blank" rel="noreferrer">{project.name}<ArrowUpRight size={24}/></a></h3>
              <strong className="project-focus">{project.focus}</strong>
              <p>{project.summary}</p>
              {i===0&&<ul className="project-details">{project.details.map(detail=><li key={detail}><ArrowRight size={14}/>{detail}</li>)}</ul>}
              <div className="project-technologies">{project.stack.map(tag=><span key={tag}>{tag}</span>)}</div>
              <div className="project-links"><a href={project.live} target="_blank" rel="noreferrer" aria-label={`Open ${project.name}`}>Open project<ArrowUpRight size={16}/></a>{project.href&&<a href={project.href} target="_blank" rel="noreferrer" aria-label={`View ${project.name} source on GitHub`}><Github size={15}/>Source code</a>}</div>
            </div>
          </article>
        ))}
      </div>
      <a className="repo-index" href={contactLinks.github} target="_blank" rel="noreferrer"><span><Github size={21}/><span>The rest of the public repos are on GitHub.<small>Private repos stay off this page.</small></span></span><span>@mrchaosdev <ArrowUpRight size={20}/></span></a>
    </section>
  );
}
