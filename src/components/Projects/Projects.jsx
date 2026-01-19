import { RevealSection, MagneticButton } from '../shared';
import { getStaggerDelay } from '../../animations';
import './Projects.css';

const Projects = ({ projectsData }) => {
    return (
        <section className="section" id="projects">
            <div className="container">
                <RevealSection>
                    <h2 className="section-heading">
                        <span className="heading-number">03.</span>
                        <span className="heading-text">Featured Projects</span>
                        <span className="heading-line" />
                    </h2>
                </RevealSection>

                <div className="projects-grid">
                    {projectsData.items.map((project, i) => (
                        <RevealSection key={project.id}>
                            <div className="project-card" style={getStaggerDelay(i, 0.1)}>
                                <div className="project-card-inner">
                                    <div className="project-number">0{i + 1}</div>
                                    <h3 className="heading-md">{project.title}</h3>
                                    <p className="text-sm text-secondary">{project.period}</p>
                                    <p className="text-body">{project.description}</p>
                                    {project.githubUrl && (
                                        <MagneticButton
                                            href={project.githubUrl}
                                            className="btn btn-outline btn-sm"
                                        >
                                            View Code →
                                        </MagneticButton>
                                    )}
                                </div>
                                <div className="project-card-bg" />
                            </div>
                        </RevealSection>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
