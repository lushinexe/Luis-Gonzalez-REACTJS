import "../css/NavBar.css"
import { FaCartArrowDown } from "react-icons/fa6";

const NavBar = () => {
    return (
        <nav className="Nav-Container">
            <img className="logo" src="../logo.png" alt="logo de la empresa" />

            <li className="enlaces">
                <a className="links" href="">HOME</a>
                <a className="links" href="">CELULARES</a>
                <a className="links" href="">COMPUTACIÓN</a>
                <a className="links" href="">ACCESORIOS</a>
            </li>

            <div className="carrito">
                <FaCartArrowDown/>
                <p className="contador">45</p>
            </div>
        </nav>
    )
}

export default NavBar;