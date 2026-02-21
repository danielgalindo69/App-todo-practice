import './Tesctocentral.css'

function Tesctocentral() {
  return (
    <div className="hero-content">
      <p className="hero-eyebrow">Bienvenido a My Website</p>

      <h1 className="hero-title">
        Diseñamos el futuro
        <br />
        <span className="hero-title-gradient">digital.</span>
      </h1>

      <p className="hero-subtitle">
        Creamos experiencias web que van más allá de lo visual — construimos
        productos que conectan, convierten y perduran en la memoria.
      </p>

      <div className="hero-actions">
        <button className="hero-btn-primary">Ver nuestro trabajo</button>
        <button className="hero-btn-secondary">
          <span className="btn-dot" />
          Hablar con nosotros
        </button>
      </div>

      <div className="hero-badge">
        <span className="badge-dot" />
        <span>Disponibles para nuevos proyectos</span>
      </div>
    </div>
  )
}

export default Tesctocentral