import './Header.css'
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
                <li><a href="#">Proyectos</a></li>
                <li><a href="#">Sobre mí</a></li>
                <li><a href="#" className="header_btn">Contacto</a></li>
            </ul>
        </nav>
    </header>
  )
}

export default Header
