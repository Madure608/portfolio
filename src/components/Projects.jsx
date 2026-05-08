import SectionHeading from './SectionHeading'
import ProjectCard from './ProjectCard'
import { projects } from '../data/portfolioData'

const Projects = () => (
  <section id="projects" className="section">
    <SectionHeading title="Projects" subtitle="Featured Work" />
    <div className="grid gap-6 md:grid-cols-2">
      {projects.map((project) => (
        <ProjectCard key={project.title} {...project} />
      ))}
    </div>
  </section>
)

export default Projects
