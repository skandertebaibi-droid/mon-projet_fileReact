import React from 'react'
import { Link } from 'react-router-dom';
import { IoMdContact } from "react-icons/io";
import { FaSquareInstagram } from "react-icons/fa6";
import { FaSquareFacebook } from "react-icons/fa6";




function Footer() {
  return (
    <>
      <div className="content_footer">
        <div className="container">
          <div className="row">
            <div className="col-12 col-md-8 class=footer-left">
              <footer>

                <a href="https://facebook.com" target="_blank" aria-label="Facebook">
                  <FaSquareFacebook className='footer-icon1' size={28}/>
                </a>


                <a href="https://instagram.com" target="_blank" aria-label="Instagram">
                   <FaSquareInstagram className='footer-icon2' size={28}/>
                </a>

                <Link to="/contact" target="_blank" aria-label="Contact">
                   <IoMdContact size={28} />
                </Link>

                <p>&copy; 2024 Ecole de Danse. Tous droits réservés.</p>
              </footer>

            </div>

            <div className="col-12 col-md-4 class=footer-right">

              <iframe title="Localisation de l'école de danse"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1547.979645904014!2d6.0768761355503145!3d46.26640411291239!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x478c63cf8bb92195%3A0x50c55f121eb8d4!2s178%20Imp.%20Gaston%20Laverri%C3%A8re%2C%2001280%20Pr%C3%A9vessin-Mo%C3%ABns!5e0!3m2!1sfr!2sfr!4v1797236413075!5m2!1sfr!2sfr"
                loading="lazy" referrerPolicy="strict-origin-when-cross-origin">
              </iframe>

            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Footer
