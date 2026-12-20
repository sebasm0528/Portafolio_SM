import './About.css'
import codigoS from '../../assets/codigoS.png'

const About = () => {
    return (
        <section className="about" id="about">
            <div className="about_content">
                <p className="about_label mono">Sobre mí</p>
                <h2 className="about_title">Primero entender, después programar.</h2>
                <p className="about_paragraph">
                    Soy Sebastian, estudiante de Desarrollo de Software en la ESFOT. Me gusta
                    resolver problemas con código: Java para la lógica y la programación orientada
                    a objetos, MySQL para los datos y React para la parte visual.
                </p>
                <p className="about_paragraph">
                    Ahora estoy practicando proyectos con bases de datos, interfaces con JavaFX y
                    aplicaciones web. Prefiero que algo funcione bien y sea fácil de leer antes
                    que complicarlo de más.
                </p>
                <ul className="about_tags">
                    <li className="about_tag mono">Java</li>
                    <li className="about_tag mono">JavaScript</li>
                    <li className="about_tag mono">React</li>
                    <li className="about_tag mono">MySQL</li>
                    <li className="about_tag mono">Git</li>
                </ul>
            </div>

            <figure className="about_figure">
                <img src={codigoS} alt="codigo SM" className="about_img" />
            </figure>
        </section>
    )
}

export default About
