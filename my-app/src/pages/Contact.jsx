import { useState } from 'react'
import './Contact.css'

const contactInfo = [
    {
        icon: '✉',
        label: 'Email',
        value: 'hola@mywebsite.io',
        sub: 'Respondemos en menos de 24h',
    },
    {
        icon: '◎',
        label: 'Ubicación',
        value: 'Ciudad de México, MX',
        sub: 'Trabajamos con clientes globales',
    },
    {
        icon: '☎',
        label: 'Teléfono',
        value: '+52 55 1234 5678',
        sub: 'Lun – Vie, 9am – 6pm CST',
    },
]

function Contact() {
    const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
    const [sent, setSent] = useState(false)
    const [focused, setFocused] = useState('')

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

    const handleSubmit = (e) => {
        e.preventDefault()
        setSent(true)
    }

    return (
        <div className="contact-page">

            {/* ===== HERO ===== */}
            <section className="contact-hero">
                <p className="contact-eyebrow">Contáctanos</p>
                <h1 className="contact-title">
                    Cuéntanos tu idea.
                    <br />
                    <span className="contact-title-sub">Hacemos el resto.</span>
                </h1>
                <p className="contact-subtitle">
                    Sin formularios eternos ni esperas. Escríbenos y te respondemos con
                    una propuesta real en menos de 24 horas.
                </p>
            </section>

            {/* ===== MAIN CONTENT ===== */}
            <div className="contact-layout">

                {/* Info Cards */}
                <aside className="contact-info">
                    {contactInfo.map((item) => (
                        <div key={item.label} className="info-card">
                            <span className="info-icon">{item.icon}</span>
                            <div>
                                <p className="info-label">{item.label}</p>
                                <p className="info-value">{item.value}</p>
                                <p className="info-sub">{item.sub}</p>
                            </div>
                        </div>
                    ))}

                    <div className="social-links">
                        <p className="social-title">Síguenos</p>
                        <div className="social-row">
                            {['Twitter', 'LinkedIn', 'GitHub', 'Dribbble'].map((s) => (
                                <button key={s} className="social-btn">{s[0]}</button>
                            ))}
                        </div>
                    </div>
                </aside>

                {/* Formulario */}
                <div className="contact-form-wrapper">
                    {sent ? (
                        <div className="form-success">
                            <div className="success-icon">✓</div>
                            <h3>¡Mensaje enviado!</h3>
                            <p>Te contactaremos en menos de 24 horas. Mientras tanto, revisa tu email.</p>
                            <button className="success-back" onClick={() => setSent(false)}>
                                Enviar otro mensaje
                            </button>
                        </div>
                    ) : (
                        <form className="contact-form" onSubmit={handleSubmit}>
                            <div className="form-row">
                                <div className={`form-group ${focused === 'name' ? 'focused' : ''} ${form.name ? 'filled' : ''}`}>
                                    <label>Nombre completo</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={form.name}
                                        onChange={handleChange}
                                        onFocus={() => setFocused('name')}
                                        onBlur={() => setFocused('')}
                                        required
                                    />
                                </div>
                                <div className={`form-group ${focused === 'email' ? 'focused' : ''} ${form.email ? 'filled' : ''}`}>
                                    <label>Correo electrónico</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={form.email}
                                        onChange={handleChange}
                                        onFocus={() => setFocused('email')}
                                        onBlur={() => setFocused('')}
                                        required
                                    />
                                </div>
                            </div>

                            <div className={`form-group ${focused === 'subject' ? 'focused' : ''} ${form.subject ? 'filled' : ''}`}>
                                <label>Asunto</label>
                                <input
                                    type="text"
                                    name="subject"
                                    value={form.subject}
                                    onChange={handleChange}
                                    onFocus={() => setFocused('subject')}
                                    onBlur={() => setFocused('')}
                                    required
                                />
                            </div>

                            <div className={`form-group ${focused === 'message' ? 'focused' : ''} ${form.message ? 'filled' : ''}`}>
                                <label>Tu mensaje</label>
                                <textarea
                                    name="message"
                                    rows={5}
                                    value={form.message}
                                    onChange={handleChange}
                                    onFocus={() => setFocused('message')}
                                    onBlur={() => setFocused('')}
                                    required
                                />
                            </div>

                            <button type="submit" className="form-submit">
                                <span>Enviar mensaje</span>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M22 2L11 13M22 2L15 22l-4-9-9-4 20-7z" />
                                </svg>
                            </button>
                        </form>
                    )}
                </div>
            </div>

        </div>
    )
}

export default Contact
