import './Header.css'
import { Link } from 'react-router'
import logo from '../../assets/logo_header.svg'

const Header = () => {
  return (
    <header>
        <nav className="header_container">
            <div className="header_logo_container">
                <figure className="header_img">
                    <img src={logo} alt="Logo_img"/>
                </figure>
                <p className="header_logo">Sebastian M.</p>
            </div>
            <ul className="header_menu">
                <li><a href="#">Inicio</a></li>
                <li><a href="#project">Proyectos</a></li>
                <li><a href="#about">Sobre mi</a></li>
                <li><a href="#contacto">Contacto</a></li>
                <li><Link to="/login" className="header_btn">Ingresar</Link></li>
            </ul>
        </nav>
    </header>
  )
}

export default Header
