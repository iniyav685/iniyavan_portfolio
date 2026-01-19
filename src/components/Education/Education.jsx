import { useEffect } from 'react';
import { RevealSection, MagneticButton } from '../shared';
import { useInView, getStaggerDelay } from '../../animations';
import './Education.css';

const Education = ({ educationData }) => {
    useEffect(() => {
        const scrollers = document.querySelectorAll(".scroller");
        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            scrollers.forEach((scroller) => {
                scroller.setAttribute("data-animated", true);
                const scrollerInner = scroller.querySelector(".scroller__inner");
                if (scrollerInner) {
                    const scrollerContent = Array.from(scrollerInner.children);
                    scrollerContent.forEach((item) => {
                        const duplicatedItem = item.cloneNode(true);
                        duplicatedItem.setAttribute("aria-hidden", true);
                        scrollerInner.appendChild(duplicatedItem);
                    });
                }
            });
        }
    }, []);

    return (
        <section className="section" id="education">
            <div className="container">
                <RevealSection>
                    <h2 className="section-heading">
                        <span className="heading-number">01.</span>
                        <span className="heading-text">Education & Skills</span>
                        <span className="heading-line" />
                    </h2>
                </RevealSection>

                <div className="education-grid">
                    {educationData.institutions.map((institution, index) => (
                        <RevealSection key={institution.id}>
                            <div className="glass-card card-hover" style={getStaggerDelay(index, 0.15)}>
                                <div className="card-glow" />
                                <h3 className="heading-md">{institution.name}</h3>
                                <p className="text-body text-sm">{institution.level}</p>
                                <p className="text-body text-accent">{institution.location}</p>
                                {institution.certificate && (
                                    <MagneticButton
                                        href={institution.certificate.url}
                                        className="btn btn-outline btn-sm"
                                    >
                                        {institution.certificate.label}
                                    </MagneticButton>
                                )}
                            </div>
                        </RevealSection>
                    ))}
                </div>

                {/* Skills Marquee */}
                <RevealSection>
                    <div className="skills-section">
                        <h3 className="heading-md skills-title">Technologies I Work With</h3>
                        <div className="scroller" data-direction="right" data-speed="fast">
                            <div className="scroller__inner">
                                {educationData.skills.row1.map((skill, i) => (
                                    <div key={i} className="skill-item">
                                        <img src={skill.image} alt={skill.name} />
                                        <span>{skill.name}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="scroller" data-direction="left" data-speed="fast" style={{ marginTop: '1rem' }}>
                            <div className="scroller__inner">
                                {educationData.skills.row2.map((skill, i) => (
                                    <div key={i} className="skill-item">
                                        <img src={skill.image} alt={skill.name} />
                                        <span>{skill.name}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </RevealSection>
            </div>
        </section>
    );
};

export default Education;
