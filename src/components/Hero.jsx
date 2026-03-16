import React from 'react'
import { motion } from 'framer-motion'

const Hero = () => {
    return (
        <section id="home" className="container">
            <div style={{ width: '100%' }}>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 style={{ color: 'var(--primary)', marginBottom: '1rem', letterSpacing: '4px' }}>HELLO, I'M</h2>
                    <h1 style={{ fontSize: '5rem', marginBottom: '1.5rem' }}>
                        Keshu <span className="text-gradient">Kumar</span>
                    </h1>
                    <p style={{
                        fontSize: '1.2rem',
                        color: 'var(--text-secondary)',
                        maxWidth: '600px',
                        marginBottom: '2.5rem'
                    }}>
                        A Full Stack Developer specializing in the MERN stack and Spring Boot.
                        I build modern, scalable web applications with a focus on clean code and user experience.
                    </p>

                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <motion.a
                            href="#projects"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            style={{
                                padding: '1rem 2rem',
                                background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
                                borderRadius: '8px',
                                fontWeight: '600',
                                color: '#fff'
                            }}
                        >
                            View My Work
                        </motion.a>
                        <motion.a
                            href="#contact"
                            whileHover={{ scale: 1.05, background: 'var(--glass)' }}
                            style={{
                                padding: '1rem 2rem',
                                border: '1px solid var(--primary)',
                                borderRadius: '8px',
                                fontWeight: '600',
                                color: 'var(--primary)'
                            }}
                        >
                            Contact Me
                        </motion.a>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}

export default Hero
