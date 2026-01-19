import { motion } from 'framer-motion';
import { RevealSection } from '../shared';
import './Experience.css';

const Experience = ({ experienceData }) => {
    return (
        <section className="section" id="experience">
            <div className="container">
                <RevealSection>
                    <motion.h2 className="section-heading">
                        <span className="heading-number">02.</span>
                        <span className="heading-text">Experience</span>
                        <span className="heading-line" />
                    </motion.h2>
                </RevealSection>

                <div className="timeline">
                    {experienceData.companies.map((company, index) => (
                        <RevealSection key={company.id}>
                            <motion.div
                                className="timeline-item"
                                whileHover={{ x: 10 }}
                                transition={{ type: 'spring', stiffness: 300 }}
                            >
                                <div className="timeline-dot">
                                    <motion.div
                                        className="dot-ping"
                                        animate={{ scale: [1, 2], opacity: [0.5, 0] }}
                                        transition={{ duration: 2, repeat: Infinity }}
                                    />
                                </div>
                                <div className="glass-card timeline-card">
                                    <div className="company-header">
                                        <motion.img
                                            src={company.logo}
                                            alt={company.name}
                                            className="company-logo"
                                            whileHover={{ rotate: 5, scale: 1.1 }}
                                        />
                                        <div>
                                            <h3 className="heading-md">{company.name}</h3>
                                            <p className="text-accent">{company.position}</p>
                                            <p className="text-body text-sm">{company.period}</p>
                                        </div>
                                    </div>
                                    {company.projects.map((project) => (
                                        <motion.div
                                            key={project.id}
                                            className="project-item"
                                            initial={{ opacity: 0, x: -20 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true }}
                                        >
                                            <h4>{project.title}</h4>
                                            {project.techStack && <p className="tech-stack">{project.techStack}</p>}
                                            <p className="text-body">{project.description}</p>
                                        </motion.div>
                                    ))}
                                </div>
                            </motion.div>
                        </RevealSection>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
