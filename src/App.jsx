import React from "react"
import { BrowserRouter, Route, Routes } from "react-router-dom"

import Btnreservation from "./composant/Btnreservation"


import Header from "./composant/Header"
import Main from "./composant/Main"
import Footer from "./composant/Footer"
import ScrollToTop from "./composant/ScrollToTop"

import A_propos_de_lecole from "./pages/A_propos_de_lecole"
import  Presentation  from "./pages/Presentation"
import Contact from "./pages/Contact"
// import Inscription from "./pages/Inscription"
// import Connexion from "./pages/Connexion"

// import Panier from "./pages/Panier"





function App() {




  return (

   

   

    <BrowserRouter>
       <Header />



      <Routes>

        <Route path="/" element={<Main/>}/>
        <Route path="/presentation" element={<Presentation/>}/>
        <Route path="/a_propos_de_lecole" element={<A_propos_de_lecole/>}/>
        <Route path="/contact" element={<Contact/>}/>
       
      </Routes>
    




      
    <Footer />
    <ScrollToTop />

    </BrowserRouter>


  

  )




}

export default App