import './Projects.css'

import academico from '../../assets/sistema-academico.svg'
import estacionamiento from '../../assets/estacionamiento.svg'
import objetos from '../../assets/objetos-perdidos.svg'

const projects = [
    {
        title: 'Sistema Académico',
        description: 'Aplicación de escritorio para gestionar estudiantes y notas con login y CRUD.',
        image: academico,
        tags: ['Java', 'JavaFX', 'MySQL'],
    },
    {
        title: 'Estacionamiento Inteligente',
        description: 'Programa en consola que controla puestos, entradas y salidas de vehículos.',
        image: estacionamiento,
        tags: ['Java', 'POO'],
    },
    {
        title: 'Objetos Perdidos',
        description: 'Sistema web para publicar y buscar objetos perdidos y encontrados.',
        image: objetos,
        tags: ['React', 'Node.js', 'MySQL'],
    },
]

const Projects = () => {
    return (
        <section className="projects" id="project">
            <p className="projects_label mono">Proyectos</p>
            <h2 className="projects_title">Cosas que programé.</h2>

            <div className="projects_cards">
                {projects.map((p) => (
                    <article className="card" key={p.title}>
                        <img src={p.image} className="card_img" alt={p.title} />
                        <div className="card_body">
                            <h3 className="card_title">{p.title}</h3>
                            <p className="card_description">{p.description}</p>
                            <ul className="card_tags">
                                {p.tags.map((t) => (
                                    <li className="card_tag mono" key={t}>{t}</li>
                                ))}
                            </ul>
                            <div className="card_buttons">
                                <a href="#" className="card_link">Repositorio</a>
                                <a href="#" className="card_link">Demo</a>
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    )
}

export default Projects
