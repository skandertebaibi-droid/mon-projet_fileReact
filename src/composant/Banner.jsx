import React from 'react'
import { Link } from 'react-router-dom'

function Banner({
    className="banner",
    ctaTo= "/Presentation",
    ctaLabel="Découvrez l'école",
}) {
    
  return (
    <>
      <section className={className}>
                    <div className="container text-center">
                        <div className="row">
                            <div className="col-6 col-xs-12">
                                <h2>Bienvenue à notre école de danse</h2>
                                <p>Découvrez nos cours de danse pour tous les niveaux et âges.</p>
                                <p>
                                    Notre école de danse vous propose des cours pour tous les âges et niveaux, <br /> dans un cadre
                                    chaleureux et accueillant.
                                </p>

                                <Link to={ctaTo}>{ctaLabel}</Link>
                            </div>
                        </div>
                    </div>
                </section>
      
    </>
  )
}

export default Banner
