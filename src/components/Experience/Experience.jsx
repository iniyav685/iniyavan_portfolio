import { RevealSection } from '../shared';
import './Experience.css';

const Experience = ({ experienceData }) => {
    return (
        <section className="section" id="experience">
            <div className="container">
                <RevealSection>
                    <h2 className="section-heading">
                        <span className="heading-number">02.</span>
                        <span className="heading-text">Experience</span>
                        <span className="heading-line" />
                    </h2>
                </RevealSection>

                <div className="timeline">
                    {experienceData.companies.map((company, index) => (
                        <RevealSection key={company.id}>
                            <div className="timeline-item" style={{ animationDelay: `${index * 0.2}s` }}>
                                <div className="timeline-dot">
                                    <div className="dot-ping" />
                                </div>
                                <div className="glass-card timeline-card">
                                    <div className="company-header">
                                        <img
                                            src={company.logo}
                                            alt={company.name}
                                            className="company-logo"
                                        />
                                        <div>
                                            <h3 className="heading-md">{company.name}</h3>
                                            <p className="text-accent">{company.position}</p>
                                            <p className="text-body text-sm">{company.period}</p>
                                        </div>
                                    </div>
                                    {company.projects.map((project) => (
                                        <div key={project.id} className="project-item">
                                            <h4>{project.title}</h4>
                                            {project.techStack && <p className="tech-stack">{project.techStack}</p>}
                                            <p className="text-body">{project.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </RevealSection>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
