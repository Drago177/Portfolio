function App() {
  return (
    <main>
      <section className="hero">
        <h1>Facundo Rios</h1>
        <h2>Desarrollador Backend</h2>
      </section>

      <section>
        <h2>Sobre mí</h2>
      </section>

      <section>
        <h2>Formación</h2>
        <ul>
          <li>Tecnicatura en Informática — Universidad Nacional de General Sarmiento (UNGS) (En curso)</li>
          <li>Programación Web Full Stack e IA — Fundación Pescar (Programa de formación)</li>
        </ul>
      </section>

      <section>
        <h2>Proyectos</h2>
        <article>
          <h3>El Transportador</h3>
          <p>Proyecto en equipo · Backend y BD · Oct – Nov 2024</p>
          <p>
            <strong>Descripción:</strong> Sistema de gestión de flota y
            mantenimiento desarrollado en equipo para la UNGS. A cargo del
            backend y la base de datos, exponiendo la API REST que consumen las
            interfaces frontend desarrolladas por el resto del equipo.
          </p>
          <p>
            <strong>Tareas destacadas:</strong> modelado relacional con
            SQLAlchemy y PostgreSQL; órdenes de compra automáticas y manuales y
            triggers en base de datos para bitácoras de auditoría; serialización
            JSON y documentación de endpoints con Swagger.
          </p>
          <p>
            <strong>Tecnologías:</strong> Python, Flask, PostgreSQL, SQLAlchemy,
            APIs REST, Swagger / OpenAPI
          </p>
          <p>
            <a
              href="https://github.com/Grupo-4-LCS-UNGS/back"
              target="_blank"
              rel="noreferrer"
            >
              Código backend
            </a>{' '}
            ·{' '}
            <a
              href="https://github.com/Grupo-4-LCS-UNGS"
              target="_blank"
              rel="noreferrer"
            >
              Organización del equipo
            </a>
          </p>
        </article>
      </section>

      <br />

      <section>
        <h2>Tecnologías</h2>
        <ul>
          <li>
            <strong>Backend:</strong> Java, Spring Boot, Python, Flask, APIs REST
          </li>
          <li>
            <strong>Bases de datos:</strong> PostgreSQL, SQL, SQLAlchemy
          </li>
          <li>
            <strong>Frontend:</strong> HTML5, CSS3, JavaScript
          </li>
          <li>
            <strong>Herramientas:</strong> Git, GitHub, Swagger / OpenAPI
          </li>
        </ul>
      </section>

      <br />

      <section>
        <h2>Contacto</h2>
        <ul>
          <li>
            <strong>LinkedIn:</strong>{' '}
            <a
              href="https://www.linkedin.com/in/facundo-a-rios"
              target="_blank"
              rel="noreferrer"
            >
              www.linkedin.com/in/facundo-a-rios
            </a>
          </li>
          <li>
            <strong>Email:</strong>{' '}
            <a href="mailto:facundorios26@gmail.com">facundorios26@gmail.com</a>
          </li>
        </ul>
      </section>
    </main>
  )
}

export default App
