import './Navbar.css';
import { Link } from 'react-router-dom';

export default function Navbar() {

    return <>
        <nav className="navbar navbar-expand-lg position-fixed top-0 start-0 end-0">
            <div className="container">
                <Link className="header fs-2 text-white navbar-brand fw-bold" to={"home"} >START REACT</Link>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="">MENU <i class="fa open-close-icon fa-align-justify"></i></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav ms-auto">
                        <li className="nav-item  ">
                            <Link className="nav-link myLinks  rounded-3 text-white  fs-4  mx-2 fw-bold " to={"portfolio"} >Portfolio</Link>
                        </li>
                        <li className="nav-item  ">
                            <Link className="nav-link myLinks  rounded-3 text-white  fs-4  mx-2 fw-bold " to={"about"} >About</Link>
                        </li>
                        <li className="nav-item ">
                            <Link className="nav-link myLinks  rounded-3 text-white  fs-4  mx-2 fw-bold " to={"contact"} >Contact</Link>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    </>
}
