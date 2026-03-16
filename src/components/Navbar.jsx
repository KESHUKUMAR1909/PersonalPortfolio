import React, { useState, useEffect, useContext } from 'react'
import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaEnvelope, FaSun, FaMoon } from 'react-icons/fa'
import { ThemeContext } from '../App'

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false)
    const { theme, toggleTheme } = useContext(ThemeContext)

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <nav style={{
            position: 'fixed',
            top: 0,
            width: '100%',
            height: '80px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 10%',
            zIndex: 1000,
            transition: 'var(--transition-fast)',
            backgroundColor: scrolled ? 'var(--glass)' : 'transparent',
            backdropFilter: scrolled ? 'blur(10px)' : 'none',
            borderBottom: scrolled ? '1px solid var(--glass-border)' : 'none'
        }}>
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary)' }}
            >
                KK
            </motion.div>
            <ul style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                {['About', 'Services', 'Projects', 'Contact'].map((item) => (
                    <motion.li
                        key={item}
                        whileHover={{ y: -2, color: 'var(--primary)' }}
                        style={{ cursor: 'pointer', fontSize: '0.9rem', fontWeight: '500' }}
                    >
                        <a href={`#${item.toLowerCase()}`}>{item}</a>
                    </motion.li>
                ))}
                <motion.li
                    onClick={toggleTheme}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    style={{ cursor: 'pointer', fontSize: '1.2rem', display: 'flex', alignItems: 'center', color: 'var(--primary)', marginLeft: '1rem' }}
                >
                    {theme === 'dark' ? <FaSun /> : <FaMoon />}
                </motion.li>
            </ul>
            <div style={{ display: 'flex', gap: '1.5rem', fontSize: '1.2rem', alignItems: 'center' }}>
                <a href="https://github.com/KESHUKUMAR1909" target="_blank" rel="noreferrer"><FaGithub /></a>
                <a href="mailto:keshukumar1909@gmail.com"><FaEnvelope /></a>
            </div>
        </nav>
    )
}

export default Navbar
