import './Footer.css'

const Footer = () => {
    return (
        <footer className="footer" id="contacto">
            <div className="footer_container">
                <p className="footer_label mono">Contacto</p>
                <h2 className="footer_title">¿Trabajamos en algo?</h2>
                <p className="footer_text">
                    Si tienes una idea o un proyecto de software, escríbeme.
                </p>
                <a href="mailto:hola@example.com" className="footer_btn">hola@example.com</a>

                <div className="footer_bottom">
                    <p className="footer_copy">Derechos reservados &copy;</p>
                    <div className="footer_links">
                        <a href="#">Facebook</a>
                        <a href="#">Instagram</a>
                        <a href="#">GitHub</a>
                        <a href="#">LinkedIn</a>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
