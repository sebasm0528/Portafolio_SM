import './Dashboard.css';
import { Link } from "react-router";

const Dashboard = () => {
  return (
    <main className="dashboard">
      <header className="dashboard-header">
        <div>
          <h1>Dashboard</h1>
          <p>Resumen de mi portafolio.</p>
        </div>

        <Link to="/" className="btn-inicio">Volver al inicio</Link>
      </header>

      <section className="dashboard-card">
        <h2>Sobre mí</h2>
        <p>Sebastian Mañay, estudiante de Desarrollo de Software en la ESFOT.</p>
        <p>Tecnologías: Java, JavaScript, React, MySQL, Git.</p>
      </section>

      <section>
        <h2>Proyectos</h2>

        <div className="dashboard-grid">
          <article className="dashboard-card">
            <h3>ESFOT RPG</h3>
            <p>Juego por consola con personajes, herencia y combate.</p>
            <p className="mono">Java, POO</p>
          </article>

          <article className="dashboard-card">
            <h3>Estacionamiento Inteligente</h3>
            <p>Sistema de gestión de estacionamiento.</p>
            <p className="mono">Java</p>
          </article>

          <article className="dashboard-card">
            <h3>Sistema académico</h3>
            <p>Aplicación con login y CRUD conectada a una base de datos.</p>
            <p className="mono">Java, JavaFX, MySQL</p>
          </article>
        </div>
      </section>
    </main>
  );
};

export default Dashboard;