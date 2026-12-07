import React from 'react'

function nav() {
  return (
    <div>
         <nav class="navbar navbar-expand-lg">
            <div class="container-fluid">
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav"
                    aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                    <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse" id="navbarNav">
                    <ul class="navbar-nav">
                        <li class="nav-item">
                            <a href="index.html">Accueil</a>
                        </li>
                        <li class="nav-item">
                            <a href="PAGE/presentation.html">Présentation</a>
                        </li>
                        <li class="nav-item">
                            <a href="PAGE/a_propos_de_l'ecole.html">A propos de l'école</a>
                        </li>
                        <li class="nav-item">
                            <a href="PAGE/contact.html">Contact</a>
                        </li>
                        <li class="nav-item">
                            <a href="PAGE/inscription.html">inscription</a>
                        </li>
                        <li class="nav-item">
                            <a href="PAGE/connexion.html">connexion</a>
                        </li>
                        <li class="nav-item">
                            <a href="PAGE/panier.html">panier</a>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
      
    </div>
  )
}

export default nav
