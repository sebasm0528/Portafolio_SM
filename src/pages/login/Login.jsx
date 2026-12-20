import './Login.css'
import { Link } from 'react-router'

const Login = () => {
    return (
        <section className="login">
            <form className="login_card">
                <p className="login_label mono">Acceso</p>
                <h2 className="login_title">Iniciar sesión</h2>
                <p className="login_text">Ingresa con tu correo y contraseña.</p>

                <label className="login_field" htmlFor="login-email">
                    Correo
                    <input id="login-email" type="email" placeholder="correo@ejemplo.com" />
                </label>

                <label className="login_field" htmlFor="login-password">
                    Contraseña
                    <input id="login-password" type="password" placeholder="••••••••" />
                </label>

                <Link to="/dashboard" className="login_btn">Ingresar</Link>

                <p className="login_footer">
                    ¿No tienes cuenta? <Link to="/registro">Regístrate</Link>
                </p>
            </form>
        </section>
    )
}

export default Login
