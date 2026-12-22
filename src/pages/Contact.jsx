import React from 'react'
import Banner from '../composant/Banner'
import { useState } from 'react'
import { use } from 'react'

function Contact() {

    
   function contact(){
    const [ prenom, setPrenom ]=useState("")
    const [nom , setNom]= useState("")
    const [telephon, setTelephone]= useState("")
    const [email, setEmail]= useState("")
    const [demande, setDemande]= useState("")
    const [message, setMessage]= useState("")
   }

    const keyContact = "Contact"


    function submit(click) {
        click.preventDefault()

        try {
            const handleContact = JSON.parse(localStorage.getItem(keyContact))|| [] ; 

            
        } catch {

            throw new Error("Error lors de la récuperation ")
            
        }
       

        const contactInfo={
            id: Date.now(),
            date: new Date.toISOString(),
            prenom : prenom.trim(),
            nom: nom.trim(),
            telephon : telephon.trim(),
            demande: demande.trim(),
            message : message ,

        }



        const newContact = handleContact()
        })

      

        
    }















  return (
        <>
            <Banner/>


            <div className="container contact-container">
                <div className="row">
                    <div className="col-12 col-md-8" >
                        <form id="contact">
                            <fieldset>
                                <legend>formulair de contact</legend>
                                <div>
                                    <label htmlFor="prenom">Prenom</label>
                                    <input type="text" id="prenom" placeholder="donner votre prenom"/>
                                </div>

                                <div>
                                    <label htmlFor="nom">Nom</label>
                                    <input type="text" id="nom" placeholder="donner votre nom"/>
                                </div>

                                <div>
                                    <label htmlFor="telephone">Numero de telephone</label>
                                    <input type="text" id="telephone" placeholder="Numero de téléphone"/>
                                </div>

                                <div>
                                    <label htmlFor="email">Email</label>
                                    <input type="email" id="email" placeholder="email"/>
                                </div>

                                <div>
                                    <label for="demande">Demande</label>
                                    <input type="text" id="demande" placeholder="demande"/>
                                </div>
                                <div>
                                    <div class="form-field">
                                        <label htmlFor="fieldTextarea" className="form-label">Message</label>
                                        <textarea className="form-control" id="fieldTextarea" rows="3"></textarea>
                                        <div>
                                            <button type="submit">Envoyer</button>

                                        </div>
                                    </div>
                                </div>
                            </fieldset>
                        </form>
                    </div>


                    <div className="col-12 col-md-4 contact">
                        <legend >Contacte de l'école</legend>
                        <p>Pour toute question ou assistance, n'hésitez pas à nous contacter :</p>
                        <p>Ecole situé en france</p>
                        <p>Téléphone: +33 1 23 45 67 89</p>
                        <p>Email: ecolebboy@gmail.com</p>

                    </div>
                </div>
            </div>


        </>
    )
}

export default Contact
