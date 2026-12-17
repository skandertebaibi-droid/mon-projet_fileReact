import React from 'react'
import { Link } from 'react-router-dom'


function Presentation() {
  return (
    <>
      <main>
        <section className="banner2">
            <div className="container text-center">
                <div className="row">
                    <div className="col-6 col-xs-12">
                        <h2>Bienvenue à notre école de danse</h2>
                        <p>Découvrez nos cours de danse pour tous les niveaux et âges.</p>
                        <p>
                            Notre école de danse vous propose des cours pour tous les âges et niveaux, dans un cadre chaleureux
                            et
                            accueillant.
                        </p>
        
                        <Link to="/inscription">Inscription</Link>
                    </div>
                </div>
            </div>
        </section>

      

        <section className="banner3">
            <h2>Proffesseur de breakdance</h2>
            <div className="container text-center">
                <div className="row">
        
        
                    <div className="col-12 col-md-8">
                        <div id="carouselExample" className="carousel slide">
                            <div className="carousel-inner">
                                <div className="carousel-item active">
                                    <img src="/assets/img/skander teb.webp" className="d-block w-100" alt="skander teb"/>
                                </div>
                                <div className="carousel-item">
                                    <img src="/assets/img/bboy imag 1.webp" className="d-block w-100" alt="bboy freez"/>
                                </div>
                                <div className="carousel-item">
                                    <img src="/assets/img/bboy image 2.webp" className="d-block w-100" alt="bboy freez"/>
                                </div>
                            </div>
                            <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample"
                                data-bs-slide="prev">
                                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                                <span className="visually-hidden">Previous</span>
                            </button>
                            <button className="carousel-control-next" type="button" data-bs-target="#carouselExample"
                                data-bs-slide="next">
                                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                                <span className="visually-hidden">Next</span>
                            </button>
                        </div>
                    </div>
        
                    <div className="col-12 col-md-4">
                        <h3>abonnement à l'année</h3>
                        <p>800$ à l'année</p>
                        <button type="button">reservation</button>
                    </div>
                </div>
            </div>
        </section>


        <section>
          <div className='video-content'>
            <h2>Découvrez le niveaux De notre proffeseur ce que il va apporter au etudient de l'ecole</h2>
            <iframe src="https://youtu.be/embed/IRLR7KLwZRw?si=mbt_e4ewIT7ZytW5"
            title="Decouvrez le niveaux De notre proffeseur ce que il va apporter au etudient de l'ecole"
            className='video-iframe'
            allowFullScreen
            ></iframe>
          </div>
        </section>
         


        <section>
            <div className="contenair2">
                <table className="table2">
                    <caption>Cours de la semaine</caption>
                    <thead>
                      <tr>
                        <th>lundi</th>
                        <th>mardi</th>
                        <th>mercredi</th>
                        <th>jeudi</th>
                        <th>vendredi</th>
                        </tr>
                    </thead>


                    <tbody>
                        <tr>
                            <td>16H30 à 17H30</td>
                            <td>18H00 à 19H00</td>
                            <td>16H00 à 18H00</td>
                            <td>18H00 à 19H00</td>
                            <td>17H30 à 19H30</td>
                        </tr>

                        <tr>
                            <td> 17H30 à 18H30</td>
                            <td>18H30 à 19H30</td>
                            <td>18h00 à 19H00</td>
                            <td>19H00 à 20h00</td>
                            <td>19H30 à 21H30</td>

                        </tr>

                        <tr>
                            <td>cours de breaking </td>
                            <td>cours de powermove</td>
                            <td>cours de traicking</td>
                            <td>cours de breaking</td>
                            <td>cours de powermove et trainig</td>

                        </tr>
                    </tbody>
        
                </table>
            </div>
        </section>

    </main>

    </>
  )
}

export default Presentation
