import React from 'react'
import { motion } from 'framer-motion'
import { FaCode, FaServer, FaCloud, FaMobileAlt } from 'react-icons/fa'

const Services = () => {
    const services = [
        {
            title: "Full Stack Development",
            icon: <FaCode />,
            description: "Building scalable web applications using the MERN stack and Java Spring Boot. Focus on clean architecture and performance.",
        },
        {
            title: "Cloud & DevOps",
            icon: <FaCloud />,
            description: "Deploying and managing applications on AWS using Docker. Implementing CI/CD pipelines for efficient delivery.",
        },
        {
            title: "Backend Architecture",
            icon: <FaServer />,
            description: "Designing robust and secure backend systems with Node.js and Spring Boot. Expert in RESTful APIs and database management.",
        },
        {
            title: "Interactive UI/UX",
            icon: <FaMobileAlt />,
            description: "Creating immersive user experiences with modern frontend technologies and 3D libraries like Three.js.",
        }
    ]

    return (
        <section id="services" className="container">
            <div style={{ width: '100%' }}>
                <motion.h2
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    style={{ fontSize: '2.5rem', marginBottom: '4rem', textAlign: 'center' }}
                >
                    Expertise & <span className="text-gradient">Services</span>
                </motion.h2>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '2.5rem'
                }}>
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 }}
                            className="glass-card"
                            style={{ padding: '2.5rem', textAlign: 'center' }}
                        >
                            <div style={{ fontSize: '3rem', color: 'var(--primary)', marginBottom: '1.5rem', display: 'flex', justifyContent: 'center' }}>
                                {service.icon}
                            </div>
                            <h3 style={{ marginBottom: '1rem' }}>{service.title}</h3>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                                {service.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Services
