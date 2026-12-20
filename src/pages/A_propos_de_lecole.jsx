import React from 'react'
import Banner from '../composant/Banner'
import { Link } from 'react-router-dom'

function A_propos_de_lecole() {
  return (
     <>
      <main>

        <Banner className="banner" ctaTo="/inscription" ctaLabel="Découvrez l'école"/>


        <section>

          <h2 className="section-titleh3">Fondateur de l'école</h2>
          <p><strong>B-Boy Skande</strong> (de son prénom Skander) est un danseur de <strong>breaking français</strong>
            actif sur la scène internationale et membre du célèbre crew <strong>Skillzoo</strong></p>
        </section>

        <section>
          <div className="container-about">
            <div>
              <p><strong>École de danse spécialisée dans les danses Hip-Hop</strong></p>
              <p>Notre école de danse est un lieu où la passion du mouvement prend vie. Nous offrons une variété de cours
                adaptés à tous les niveaux, des grands débutants aux danseurs avancés.</p>
              <p>Nos instructeurs expérimentés sont dédiés à aider chaque élève à atteindre son plein potentiel et à
                s'épanouir dans l'art de la danse urbaine.</p>
              <p>Rejoignez-nous pour une expérience enrichissante, où vous pourrez développer vos compétences en
                <strong>Breakdance</strong>, <strong>Powermoves</strong> et <strong>Tricking</strong> au sein d'une
                communauté dynamique.</p>
            </div>
            <div>

              <p>Notre école de danse a été fondée en <strong>2026</strong> avec la vision de créer un espace où les
                passionnés peuvent se réunir, apprendre et s'exprimer librement.</p>
              <p>Depuis sa création, nous accueillons des élèves de tous âges et de tous niveaux.</p>
              <p>Notre accompagnement se fait durant toute l'année dans la joie, la sécurité et la bonne humeur.</p>
              <p><strong>Référence de la danse urbaine et acrobatique en France.</strong></p>
            </div>

          </div>
        </section>
      </main>


      
      
    </>
  )
  
}

export default A_propos_de_lecole
