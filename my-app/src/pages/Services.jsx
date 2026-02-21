import './Services.css'

const projects = [
    {
        id: 1,
        title: 'Luxe Store',
        category: 'E-Commerce',
        tags: ['React', 'Node.js', 'MongoDB'],
        description: 'Tienda online de lujo con experiencia de compra inmersiva, pasarela de pago integrada y panel de administración.',
        gradient: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 40%, #0f3460 100%)',
        accent: '#e94560',
        mockElements: ['header', 'hero', 'grid', 'footer'],
    },
    {
        id: 2,
        title: 'MindFlow',
        category: 'SaaS Dashboard',
        tags: ['Next.js', 'TypeScript', 'Tailwind'],
        description: 'Plataforma de gestión de proyectos con analytics en tiempo real, IA integrada y flujos de trabajo colaborativos.',
        gradient: 'linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)',
        accent: '#00d4ff',
        mockElements: ['sidebar', 'chart', 'cards', 'table'],
    },
    {
        id: 3,
        title: 'Nomad Journal',
        category: 'Blog & Media',
        tags: ['Gatsby', 'GraphQL', 'Contentful'],
        description: 'Revista digital de viajes con galería inmersiva, artículos long-form y sistema de suscripción premium.',
        gradient: 'linear-gradient(135deg, #2d1b69 0%, #11998e 100%)',
        accent: '#f8b500',
        mockElements: ['hero', 'article', 'gallery', 'cta'],
    },
    {
        id: 4,
        title: 'FinTrack Pro',
        category: 'Fintech App',
        tags: ['React Native', 'Firebase', 'Chart.js'],
        description: 'App móvil de finanzas personales con seguimiento de gastos, metas de ahorro y reportes inteligentes.',
        gradient: 'linear-gradient(135deg, #0a0a0a 0%, #1c1c1e 50%, #2a2a2e 100%)',
        accent: '#30d158',
        mockElements: ['graph', 'balance', 'transactions', 'stats'],
    },
    {
        id: 5,
        title: 'ArtVault',
        category: 'Plataforma NFT',
        tags: ['React', 'Web3.js', 'Solidity'],
        description: 'Marketplace de arte digital con integración blockchain, subastas en vivo y galería de coleccionistas.',
        gradient: 'linear-gradient(135deg, #1a0533 0%, #3d0066 50%, #6600cc 100%)',
        accent: '#bf00ff',
        mockElements: ['gallery', 'auction', 'wallet', 'trending'],
    },
    {
        id: 6,
        title: 'PulseGym',
        category: 'Health & Fitness',
        tags: ['React', 'Express', 'PostgreSQL'],
        description: 'Plataforma de entrenamiento personalizado con seguimiento de rutinas, nutrición y comunidad fitness.',
        gradient: 'linear-gradient(135deg, #1a0000 0%, #3d0000 50%, #7b0000 100%)',
        accent: '#ff453a',
        mockElements: ['dashboard', 'workout', 'progress', 'community'],
    },
]

const MockBrowser = ({ project }) => (
    <div className="mock-browser">
        {/* Barra del navegador */}
        <div className="browser-bar">
            <div className="browser-dots">
                <span style={{ background: '#ff5f57' }} />
                <span style={{ background: '#febc2e' }} />
                <span style={{ background: '#28c840' }} />
            </div>
            <div className="browser-url">
                <span>🔒</span>
                <span>{project.title.toLowerCase().replace(' ', '')}.io</span>
            </div>
        </div>

        {/* Vista previa del sitio */}
        <div className="browser-content" style={{ background: project.gradient }}>
            {/* Mock hero */}
            <div className="mock-hero">
                <div className="mock-nav">
                    <div className="mock-logo" style={{ background: project.accent }} />
                    <div className="mock-menu">
                        {[1, 2, 3].map(i => <div key={i} className="mock-menu-item" />)}
                    </div>
                </div>
                <div className="mock-headline">
                    <div className="mock-line long" style={{ background: `${project.accent}cc` }} />
                    <div className="mock-line medium" />
                    <div className="mock-line short" />
                    <div className="mock-btn" style={{ background: project.accent }} />
                </div>
            </div>

            {/* Mock cards/grid */}
            <div className="mock-grid">
                {[1, 2, 3].map(i => (
                    <div key={i} className="mock-card-mini">
                        <div className="mock-card-top" style={{ background: `${project.accent}33` }} />
                        <div className="mock-card-lines">
                            <div className="mock-line medium" />
                            <div className="mock-line short" />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </div>
)

function Services() {
    return (
        <div className="services-page">

            {/* ===== HERO SECTION ===== */}
            <section className="services-hero">
                <p className="services-eyebrow">Portafolio de Proyectos</p>
                <h1 className="services-title">
                    Construimos experiencias
                    <span className="services-title-accent"> digitales</span>
                    <br />que dejan huella.
                </h1>
                <p className="services-subtitle">
                    Desde startups hasta empresas consolidadas, transformamos ideas en productos
                    digitales de alta calidad. Cada proyecto es una oportunidad para redefinir
                    los estándares de la industria.
                </p>

                <div className="services-stats">
                    <div className="stat-item">
                        <span className="stat-number">48+</span>
                        <span className="stat-label">Proyectos entregados</span>
                    </div>
                    <div className="stat-divider" />
                    <div className="stat-item">
                        <span className="stat-number">98%</span>
                        <span className="stat-label">Clientes satisfechos</span>
                    </div>
                    <div className="stat-divider" />
                    <div className="stat-item">
                        <span className="stat-number">5★</span>
                        <span className="stat-label">Valoración promedio</span>
                    </div>
                </div>
            </section>

            {/* ===== CARDS GRID ===== */}
            <section className="services-grid-section">
                <div className="services-grid">
                    {projects.map((project) => (
                        <article key={project.id} className="project-card">
                            <MockBrowser project={project} />

                            <div className="card-body">
                                <div className="card-header-row">
                                    <span className="card-category" style={{ color: project.accent, borderColor: `${project.accent}44`, background: `${project.accent}11` }}>
                                        {project.category}
                                    </span>
                                    <div className="card-arrow">→</div>
                                </div>

                                <h3 className="card-title">{project.title}</h3>
                                <p className="card-description">{project.description}</p>

                                <div className="card-tags">
                                    {project.tags.map(tag => (
                                        <span key={tag} className="card-tag">{tag}</span>
                                    ))}
                                </div>
                            </div>

                            {/* Brillo en hover */}
                            <div className="card-shine" />
                        </article>
                    ))}
                </div>
            </section>

            {/* ===== CTA SECTION ===== */}
            <section className="services-cta">
                <div className="cta-glow" />
                <p className="services-eyebrow">¿Tienes una idea?</p>
                <h2 className="cta-title">Convirtamos tu visión en realidad</h2>
                <p className="cta-subtitle">
                    Cuéntanos tu proyecto y construiremos algo extraordinario juntos.
                </p>
                <button className="cta-btn">
                    <span>Hablemos</span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                </button>
            </section>

        </div>
    )
}

export default Services
