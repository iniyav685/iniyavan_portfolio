import { motion } from 'framer-motion';
import { RevealSection, MagneticButton } from '../shared';
import { containerVariants, itemVariants } from '../../animations';
import './Projects.css';

const Projects = ({ projectsData }) => {
    return (
        <section className="section" id="projects">
            <div className="container">
                <RevealSection>
                    <motion.h2 className="section-heading">
                        <span className="heading-number">03.</span>
                        <span className="heading-text">Featured Projects</span>
                        <span className="heading-line" />
                    </motion.h2>
                </RevealSection>

                <motion.div
                    className="projects-grid"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    {projectsData.items.map((project, i) => (
                        <motion.div
                            key={project.id}
                            className="project-card"
                            variants={itemVariants}
                            whileHover={{ y: -10 }}
                        >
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
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Projects;
