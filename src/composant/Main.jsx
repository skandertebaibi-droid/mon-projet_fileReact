import React from 'react'
import { useState , useEffect } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { Link } from 'react-router-dom';
import Banner from './Banner';



function Main() {


     const coursDisponible = [
        {
          id: 1, nom :  "Cours de breakdance", prix : 40 , img : [
            "/assets/img/bboy imag 1.webp",
            "/assets/img/bboy image 2.webp"
          ]
        },
        {
            id : 2, nom : "Cours Powermoves", prix : 50 , img : ["/assets/img/POWERMOVE.webp"]
        },
        {
          id : 3, nom : "Cours de Tricking", prix : 60 , img : ["/assets/img/tricking2.webp"]
        }
     ]


  
      const [Btnreservation, setBtnreservation]= useState(()=>{
        return JSON.parse(localStorage.getItem("reservationCours")) || [];
      })
  
  
  
      useEffect(()=>{
  
      localStorage.setItem("reservationCours", JSON.stringify(Btnreservation))
  
  
  
      },[Btnreservation])
  
  
       const handleReservation = (cours)=>{
        const newReservation = {
          id : Date.now(),
          date : new Date().toLocaleDateString(),
          nom : cours.nom,
          prix : cours.prix,
          img : cours.img , 

  
        }
  
        setBtnreservation((el)=>[...el, newReservation])
  
       }
  
  
   
  




    return (

    <>
            <main>

                <Banner className="banner" ctaTo="/presentation" ctaLabel="Découvrez l'école"/>
                

                <section>
                    <h2>Notre école de danse urbaine vous ouvre ses portes !</h2>
                    <p>
                        Que vous rêviez d’apprendre vos premiers pas au sol, de maîtriser des figures spectaculaires ou de repousser
                        les lois de la gravité, notre école vous offre un cadre sécurisé, dynamique et bienveillant pour progresser à
                        votre rythme.
                    </p>
                </section>

                <section className="banner3">
                    <div className="container text-center">
                        <div className="row">
                            <div className="col-12 col-md-7">
                                <div id="carouselExample" className="carousel slide">
                                    <div className="carousel-inner">
                                        <div className="carousel-item active">
                                            <img src="/assets/img/bboy imag 1.webp" className="d-block w-100" alt="freez de type hand stand" />
                                        </div>
                                        <div className="carousel-item">
                                            <img src="/assets/img/bboy image 2.webp" className="d-block w-100" alt="freez de bboy" />
                                        </div>
                                    </div>
                                    <button
                                        className="carousel-control-prev"
                                        type="button"
                                        data-bs-target="#carouselExample"
                                        data-bs-slide="prev"
                                    >
                                        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                                        <span className="visually-hidden">Previous</span>
                                    </button>
                                    <button
                                        className="carousel-control-next"
                                        type="button"
                                        data-bs-target="#carouselExample"
                                        data-bs-slide="next"
                                    >
                                        <span className="carousel-control-next-icon" aria-hidden="true"></span>
                                        <span className="visually-hidden">Next</span>
                                    </button>
                                </div>
                            </div>
                            <div className="col-12 col-md-5">
                                <h2>Cours de breakdance</h2>
                                <p>cours d'essai 40$</p>
                                <button type="button" onClick={()=>handleReservation(coursDisponible[0])}>reservation</button>
                            </div>
                        </div>
                    </div>
                </section>

                <section>
                    <h2>Explore tous les styles, réserve celui qui te ressemble</h2>
                    <p>Notre école de danse urbaine propose une variété de styles pour satisfaire tous les goûts et niveaux.</p>
                    <p>
                        Que tu sois passionné par le <strong>breakdance</strong>, les <strong>powermoves</strong> ou le{' '}
                        <strong>tricking</strong>, nous avons des cours adaptés à tes besoins.
                    </p>
                </section>

                <section className="content-flexbox">
                    <div className="container" id="cours">
                        {coursDisponible.map((cours)=>(
                        <article key={cours.id}>
                            <h3>{cours.nom}</h3>
                            <img src={Array.isArray(cours.img) ? cours.img[0] : cours.img} alt={cours.nom} />
                            <h4>cours d'essai {cours.prix}$</h4>
                            <button type="button" onClick={()=>handleReservation(cours)} className="btnBreakCours">reservation</button>
                        </article>
                        ))}

                        {/* <article>
                            <h3>Cours Powermoves</h3>
                            <img src="/assets/img/POWERMOVE.webp" alt="cours powermoves" />
                            <h4>cours d'essai 50$</h4>
                            <button type="button" onClick={()=>handleReservation.map()} className="btnBreakCours">reservation</button>
                        </article>
                        <article>
                            <h3>Cours de Tricking</h3>
                            <img src='/assets/img/tricking2.webp' alt='cours de tricking '/>
                            <h4>cours d'essai 60$</h4>
                            <button type='button' onClick={()=>handleReservation.map()}></button>
                        </article> */}
                    </div>
                </section>

                <section>
                    <div className="content-table">
                        <table className="table1">
                            <caption>cours disponible</caption>
                            <thead>
                                <tr>
                                    <th>Discipline</th>
                                    <th>Style</th>
                                    <th>Inscription</th>
                                </tr>
                            </thead>

                            <tbody>
                                <tr>
                                    <td>Breakdance</td>
                                    <td>
                                        <img src="/assets/img/bgirl image.webp" alt="cours breakdance" aria-label="cours breakdance" />
                                    </td>
                                    <td>
                                        <button type="button" className="btnIncrit">Inscription</button>
                                    </td>
                                </tr>
                                <tr>
                                    <td>Powermoves</td>
                                    <td>
                                        <img src="/assets/img/POWERMOVE.webp" alt="cours powermoves" aria-label="cours powermoves" />
                                    </td>
                                    <td>
                                        <button type="button" className="btnIncrit">Inscription</button>
                                    </td>
                                </tr>
                                <tr>
                                    <td>Tricking</td>
                                    <td>
                                        <span className="new_dis">new</span>
                                        <img src="/assets/img/tricking.webp" alt="cours tricking" aria-label="cours tricking" />
                                    </td>
                                    <td>
                                        <button type="button" className="btnIncrit">Inscription</button>
                                    </td>
                                </tr>
                                <tr>
                                    <td>PROMOTION</td>
                                    <td colSpan="2">promotion de 20% sur la premiere année</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>


            </main>

    </>  
    
  )
}

export default Main
