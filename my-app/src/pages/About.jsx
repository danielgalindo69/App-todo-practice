import './About.css'

const team = [
    {
        name: 'Alejandro Reyes',
        role: 'CEO & Fundador',
        bio: 'Más de 10 años construyendo productos digitales para empresas Fortune 500 y startups unicornio.',
        initials: 'AR',
        gradient: 'linear-gradient(135deg, #1a1a2e, #0f3460)',
        accent: '#4d9fff',
    },
    {
        name: 'Valentina Cruz',
        role: 'Lead Designer',
        bio: 'Ex-Airbnb. Especialista en sistemas de diseño, motion y experiencias centradas en el usuario.',
        initials: 'VC',
        gradient: 'linear-gradient(135deg, #2d1b69, #6600cc)',
        accent: '#bf5fff',
    },
    {
        name: 'Mateo Línares',
        role: 'Tech Lead',
        bio: 'Arquitecto de software full-stack. Apasionado por el rendimiento y la escalabilidad sin compromisos.',
        initials: 'ML',
        gradient: 'linear-gradient(135deg, #0a2a1f, #0a5c3a)',
        accent: '#30d158',
    },
    {
        name: 'Sofía Mendoza',
        role: 'Growth & Estrategia',
        bio: 'Conecta los puntos entre negocio y tecnología. Especialista en lanzamientos que generan impacto real.',
        initials: 'SM',
        gradient: 'linear-gradient(135deg, #2e1000, #7b3000)',
        accent: '#ff9f0a',
    },
]

const values = [
    {
        icon: '◈',
        title: 'Obsesión por el detalle',
        desc: 'Cada píxel importa. Cada interacción es una oportunidad de sorprender.',
    },
    {
        icon: '⟳',
        title: 'Iteración continua',
        desc: 'No entregamos y desaparecemos. Crecemos junto a cada proyecto que construimos.',
    },
    {
        icon: '◎',
        title: 'Transparencia total',
        desc: 'Comunicación honesta en cada etapa. Sabrás siempre dónde está tu proyecto.',
    },
    {
        icon: '⌘',
        title: 'Tecnología con propósito',
        desc: 'No usamos tecnología por moda. Elegimos las herramientas que mejor resuelven el problema.',
    },
]

function About() {
    return (
        <div className="about-page">

            {/* ===== HERO ===== */}
            <section className="about-hero">
                <div className="about-hero-content">
                    <p className="about-eyebrow">Quiénes Somos</p>
                    <h1 className="about-title">
                        No somos una agencia.<br />
                        <span className="about-title-italic">Somos tu equipo.</span>
                    </h1>
                    <p className="about-subtitle">
                        Fundado en 2019, nacimos con una convicción: el mundo necesita menos software mediocre
                        y más productos que cambien vidas. Desde entonces, hemos construido más de 48 proyectos
                        para clientes en 12 países, siempre con el mismo norte — excelencia sin negociación.
                    </p>
                </div>

                <div className="about-hero-visual">
                    <div className="visual-ring outer-ring" />
                    <div className="visual-ring middle-ring" />
                    <div className="visual-ring inner-ring" />
                    <div className="visual-center">
                        <span className="visual-year">2019</span>
                        <span className="visual-label">Fundación</span>
                    </div>
                </div>
            </section>

            {/* ===== MANIFIESTO ===== */}
            <section className="about-manifesto">
                <div className="manifesto-line" />
                <blockquote className="manifesto-quote">
                    "El buen diseño no es cómo se ve algo. Es cómo funciona, cómo se siente,
                    y qué historia cuenta a quien lo usa."
                </blockquote>
                <div className="manifesto-line" />
            </section>

            {/* ===== TEAM ===== */}
            <section className="about-team">
                <div className="section-header">
                    <p className="about-eyebrow">Nuestro Equipo</p>
                    <h2 className="section-title">Las personas detrás del trabajo</h2>
                </div>

                <div className="team-grid">
                    {team.map((member) => (
                        <div key={member.name} className="team-card">
                            <div className="member-avatar" style={{ background: member.gradient }}>
                                <span className="member-initials" style={{ color: member.accent }}>
                                    {member.initials}
                                </span>
                                <div className="avatar-glow" style={{ background: member.accent }} />
                            </div>
                            <div className="member-info">
                                <h3 className="member-name">{member.name}</h3>
                                <p className="member-role" style={{ color: member.accent }}>{member.role}</p>
                                <p className="member-bio">{member.bio}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* ===== VALORES ===== */}
            <section className="about-values">
                <div className="section-header">
                    <p className="about-eyebrow">Nuestra Filosofía</p>
                    <h2 className="section-title">Lo que nos define</h2>
                </div>

                <div className="values-grid">
                    {values.map((v) => (
                        <div key={v.title} className="value-card">
                            <span className="value-icon">{v.icon}</span>
                            <h3 className="value-title">{v.title}</h3>
                            <p className="value-desc">{v.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

        </div>
    )
}

export default About
