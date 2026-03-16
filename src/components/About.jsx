import React from 'react'
import { motion } from 'framer-motion'
import { FaCode, FaServer, FaCloud } from 'react-icons/fa'

const About = () => {
    const skills = [
        { title: 'Frontend', icon: <FaCode />, techs: ['React.js', 'JavaScript', 'HTML/CSS'] },
        { title: 'Backend', icon: <FaServer />, techs: ['Node.js', 'Express', 'Java', 'Spring Boot'] },
        { title: 'DevOps & Database', icon: <FaCloud />, techs: ['AWS', 'Docker', 'MongoDB', 'SQL'] }
    ]

    return (
        <section id="about" className="container">
            <div style={{ width: '100%' }}>
                <motion.h2
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center' }}
                >
                    About <span className="text-gradient">Me</span>
                </motion.h2>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '2rem'
                }}>
                    {skills.map((skill, index) => (
                        <motion.div
                            key={skill.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.2 }}
                            className="glass-card"
                            style={{ padding: '2rem' }}
                        >
                            <div style={{ fontSize: '2.5rem', color: 'var(--primary)', marginBottom: '1rem' }}>
                                {skill.icon}
                            </div>
                            <h3 style={{ marginBottom: '1rem' }}>{skill.title}</h3>
                            <ul style={{ color: 'var(--text-secondary)' }}>
                                {skill.techs.map(t => <li key={t} style={{ marginBottom: '0.5rem' }}>• {t}</li>)}
                            </ul>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    style={{ marginTop: '4rem', textAlign: 'center' }}
                >
                    <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '800px', margin: '0 auto' }}>
                        Build. Break. Learn. Improve. Coding is not just a skill—it's a mindset of growth and curiosity.
                        I'm currently focused on strengthening backend architecture and working on scalable MERN applications.
                    </p>
                </motion.div>
            </div>
        </section>
    )
}

export default About
