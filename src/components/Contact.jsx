import React from 'react'
import { motion } from 'framer-motion'
import { FaEnvelope, FaPhone, FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa'

const Contact = () => {
    const whatsappNumber = "9340179767"
    const whatsappUrl = `https://wa.me/${whatsappNumber}`

    return (
        <section id="contact" className="container" style={{ paddingBottom: '10rem' }}>
            <div style={{ width: '100%' }}>
                <motion.h2
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    style={{ fontSize: '2.5rem', marginBottom: '4rem', textAlign: 'center' }}
                >
                    Get In <span className="text-gradient">Touch</span>
                </motion.h2>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '4rem'
                }}>
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                    >
                        <h3 style={{ marginBottom: '2rem' }}>Contact Information</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                                <div style={{ width: '50px', height: '50px', background: 'var(--glass)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
                                    <FaEnvelope />
                                </div>
                                <div>
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Email Me</p>
                                    <p>keshukumar1909@gmail.com</p>
                                </div>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                                <div style={{ width: '50px', height: '50px', background: 'var(--glass)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--secondary)' }}>
                                    <FaPhone />
                                </div>
                                <div>
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Call Me</p>
                                    <p>+91 {whatsappNumber}</p>
                                </div>
                            </div>
                            <motion.a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noreferrer"
                                whileHover={{ scale: 1.05 }}
                                style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '1rem',
                                    padding: '1rem 2rem',
                                    background: '#25D366',
                                    color: '#fff',
                                    borderRadius: '12px',
                                    fontWeight: '700',
                                    marginTop: '1rem',
                                    width: 'fit-content'
                                }}
                            >
                                <FaWhatsapp style={{ fontSize: '1.5rem' }} /> Chat on WhatsApp
                            </motion.a>
                        </div>

                        <div style={{ display: 'flex', gap: '1.5rem', marginTop: '4rem', fontSize: '1.5rem' }}>
                            <a href="https://github.com/KESHUKUMAR1909" target="_blank" rel="noreferrer" style={{ color: 'var(--text-secondary)' }}><FaGithub /></a>
                            <a href="#" style={{ color: 'var(--text-secondary)' }}><FaLinkedin /></a>
                        </div>
                    </motion.div>

                    <motion.form
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
                    >
                        <input
                            type="text"
                            placeholder="Your Name"
                            style={{ padding: '1.2rem', background: 'var(--glass)', border: '1px solid var(--glass-border)', color: 'var(--text-primary)', borderRadius: '8px', outline: 'none' }}
                        />
                        <input
                            type="email"
                            placeholder="Your Email"
                            style={{ padding: '1.2rem', background: 'var(--glass)', border: '1px solid var(--glass-border)', color: 'var(--text-primary)', borderRadius: '8px', outline: 'none' }}
                        />
                        <textarea
                            placeholder="Your Message"
                            rows="5"
                            style={{ padding: '1.2rem', background: 'var(--glass)', border: '1px solid var(--glass-border)', color: 'var(--text-primary)', borderRadius: '8px', outline: 'none', resize: 'none' }}
                        ></textarea>
                        <button
                            type="button"
                            onClick={() => window.open(whatsappUrl, '_blank')}
                            style={{
                                padding: '1.2rem',
                                background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
                                color: '#fff',
                                fontWeight: '600',
                                borderRadius: '8px',
                                transition: 'var(--transition-fast)'
                            }}
                        >
                            Send via WhatsApp
                        </button>
                    </motion.form>
                </div>
            </div>
        </section>
    )
}

export default Contact
