import React from 'react'
import { useState, useEffect} from 'react'
import { data, Form } from 'react-router-dom'


function Btnreservation({id, nom , prix , img}) {


    const [Btnreservation, setBtnreservation]= useState()


    useEffect(()=>{

        const btn = setBtnreservation((click)=>{
        click.JSON.parse(localStorage.getItem("reservationCours") || []);
        
        const newsReservation = {
            id : Date.new(),
            nom : nom ,
            prix: prix ,
            img: img ,

        }

         btn.push(newsReservation)
         localStorage.setItem("reservationCours", JSON.stringify(newsReservation));
         Form.reset()



    })




    },[setBtnreservation]);


  


  return (
    <>

    <button type='button' oneClick={btn} className='btnReservation'>
     réservervation
    </button>
    
    
    </>

  )
}

export default Btnreservation
