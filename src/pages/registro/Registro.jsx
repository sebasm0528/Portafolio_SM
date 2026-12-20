import './Registro.css'
import { Link } from 'react-router'

const Registro = () => {
    return (
        <section className="registro">
            <form className="registro_card">
                <p className="registro_label mono">Nueva cuenta</p>
                <h2 className="registro_title">Crear cuenta</h2>
                <p className="registro_text">Llena tus datos para registrarte.</p>

                <label className="registro_field" htmlFor="reg-name">
                    Nombre completo
                    <input id="reg-name" type="text" placeholder="Tu nombre" />
                </label>

                <label className="registro_field" htmlFor="reg-email">
                    Correo
                    <input id="reg-email" type="email" placeholder="correo@ejemplo.com" />
                </label>

                <label className="registro_field" htmlFor="reg-password">
                    Contraseña
                    <input id="reg-password" type="password" placeholder="••••••••" />
                </label>

                <label className="registro_field" htmlFor="reg-confirm">
                    Confirmar contraseña
                    <input id="reg-confirm" type="password" placeholder="••••••••" />
                </label>

                <Link to="/login" className="registro_btn">Registrarse</Link>

                <p className="registro_footer">
                    ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
                </p>
            </form>
        </section>
    )
}

export default Registro
