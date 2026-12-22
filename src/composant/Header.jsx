import React from 'react'
import { Link } from 'react-router-dom'
import "./Header.css"
import { Pointer } from 'lucide'



function Header() {


    const logo = "/assets/img/logo.webp"



  return (
        <div>
            <header className="header">
                <div style={{display:'flex', }}>
                    <img src={logo} alt="Logo de l'école de danse" style={{ height: "60px", cursor: Pointer,}}  />
                    <h1>Ecole de <span>Danse</span></h1>
                </div>

                <nav className="navbar navbar-expand-lg">
                    <div className="container-fluid">
                        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav"
                            aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                            <span className="navbar-toggler-icon"></span>
                        </button>
                        <div className="collapse navbar-collapse" id="navbarNav">
                            <ul className="navbar-nav">
                                <li className="nav-item">
                                    <Link className='nav-link' to="/">Accueil</Link>
                                </li>
                                <li className="nav-item">
                                    <Link className='nav-link' to="/presentation">Présentation</Link>
                                </li>
                                <li className="nav-item">
                                    <Link className='nav-link' to="/a_propos_de_lecole">A propos de l'école</Link>
                                </li>
                                <li className="nav-item">
                                    <Link className='nav-link' to="/contact">Contact</Link>
                                </li>
                                <li className="nav-item">
                                    <Link className='nav-link' to="/inscription">inscription</Link>
                                </li>
                                <li className="nav-item">
                                    <Link className='nav-link' to="/connexion">connexion</Link>
                                </li>
                                <li className="nav-item">
                                    <Link className='nav-link' to="/panier">panier</Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </nav>
            </header>
        </div>
    )
}

export default Header
