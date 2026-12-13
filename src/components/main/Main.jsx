import './Main.css'
import heroImg from '../../assets/hero_illustration.svg'

const Main = () => {
  return (
    <main>
      <section className="hero">
        <div className="hero_content">
          <p className="hero_text1">Hola, soy Sebastian Mañay</p>

          <h1 className="hero_title">
            Diseño cosas que dan ganas de mirar.
          </h1>

          <p className="hero_text">
            Hago webs, identidades y otras cosas visuales.
            <br />
            Me gusta probar ideas sin tomármelo todo tan en serio.
          </p>

          <div className="hero_actions">
            <a href="#proyectos" className="hero_btn">Ver mis proyectos</a>
            <a href="#sobre-mi" className="hero_link">Un poco sobre mí</a>
          </div>
        </div>

        <figure className="hero_visual">
          <img src={heroImg} alt="smile" className="hero_img" />
          <figcaption className="hero_caption">Fig. 01 / No todo tiene que ser serio</figcaption>
        </figure>
      </section>
    </main>
  )
}

export default Main
