import React from 'react'
import { motion } from 'framer-motion'
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa'

const Projects = () => {
    const projects = [
        {
            title: 'College ERP System',
            description: 'A comprehensive full-stack ERP system for college management with role-based access control.',
            tags: ['Java', 'Spring Boot', 'React', 'MongoDB'],
            link: 'https://github.com/KESHUKUMAR1909/CollegeERP-backend'
        },
        {
            title: 'Socket.io Chat App',
            description: 'Real-time messaging application with private rooms and live notifications.',
            tags: ['Node.js', 'Express', 'Socket.io', 'React'],
            link: 'https://github.com/KESHUKUMAR1909/Socket.ioChatApp'
        },
        {
            title: 'Complete Stock Platform',
            description: 'End-to-end stock trading and analysis platform with real-time data visualization.',
            tags: ['React', 'Node.js', 'Chart.js', 'API'],
            link: 'https://github.com/KESHUKUMAR1909/CompleteStockPlatform'
        },
        {
            title: 'CollegeProject-Lovable',
            description: 'A high-scale college project focusing on interactive UI and complex backend logic.',
            tags: ['MERN Stack', 'Redux', 'Cloudinary'],
            link: 'https://github.com/KESHUKUMAR1909/CollegeProject-Lovable'
        },
        {
            title: 'Spotify Clone',
            description: 'Responsive Spotify clone with dynamic loading playlists and songs from internal server.',
            tags: ['JavaScript', 'Audio', 'Responsive'],
            link: 'https://github.com/KESHUKUMAR1909/Spotify-Clone'
        },
        {
            title: 'GameZones',
            description: 'A platform for gaming enthusiasts built with JavaScript.',
            tags: ['JavaScript', 'Games', 'Web'],
            link: 'https://github.com/KESHUKUMAR1909/GameZones'
        },
        {
            title: 'Event Booking API',
            description: 'Robust backend API for event management, ticketing, and user registrations.',
            tags: ['Java', 'Spring Boot', 'MySQL'],
            link: 'https://github.com/KESHUKUMAR1909/EventBookingApi'
        },
        {
            title: 'Chatbot Full Stack',
            description: 'AI-powered chatbot with frontend and backend integration for intelligent conversations.',
            tags: ['Node.js', 'Python', 'React'],
            link: 'https://github.com/KESHUKUMAR1909/Chatbot-backend'
        }
    ]

    return (
        <section id="projects" className="container">
            <div style={{ width: '100%' }}>
                <motion.h2
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center' }}
                >
                    Featured <span className="text-gradient">Projects</span>
                </motion.h2>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
                    gap: '2.5rem'
                }}>
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            whileHover={{ y: -10 }}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 }}
                            className="glass-card"
                            style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
                        >
                            <div style={{ padding: '2rem', flex: 1 }}>
                                <h3 style={{ marginBottom: '1rem', fontSize: '1.5rem' }}>{project.title}</h3>
                                <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '0.95rem' }}>
                                    {project.description}
                                </p>
                                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
                                    {project.tags.map(tag => (
                                        <span key={tag} style={{
                                            fontSize: '0.75rem',
                                            padding: '4px 10px',
                                            borderRadius: '20px',
                                            background: 'var(--glass)',
                                            border: '1px solid var(--glass-border)',
                                            color: 'var(--primary)'
                                        }}>
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                                <div style={{ display: 'flex', gap: '1.5rem', marginTop: 'auto' }}>
                                    <a href={project.link} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--primary)' }}>
                                        <FaGithub /> Repository
                                    </a>
                                    <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                                        <FaExternalLinkAlt /> Demo
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Projects
