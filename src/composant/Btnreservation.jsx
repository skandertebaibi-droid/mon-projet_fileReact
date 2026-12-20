import React from 'react'
import { useState, useEffect} from 'react'
import { data, Form } from 'react-router-dom'



// const reservationKey = "reservationCours";


// function loadReservation() {

//   try {
//     const save = localStorage.getItem(reservationKey) 
//     return save ? JSON.parse(save) : []

//   } catch {

//     return []
     
//   }
// }


function Btnreservation({id, nom , prix }) {


    const [Btnreservation, setBtnreservation]= useState(()=>{
      return JSON.parse(localStorage.getItem("reservationCours")) || [];
    })



    useEffect(()=>{

      localStorage.setItem("reservationCours", JSON.stringify(Btnreservation))



    },[Btnreservation])


     const handleReservation = ()=>{
      const newReservation = {
        id : Date.now(),
        nom : nom ,
        prix : prix ,
        date : new Date().toLocaleDateString()

      }

      setBtnreservation((el)=>[...el, newReservation])

     }


 






  


  return (
    <>

    <button type='button' oneClick={handleReservation} className='btnReservation'>
     réservervation
    </button>
    
    
    </>

  )
}

export default Btnreservation
