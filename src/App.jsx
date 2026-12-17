import React from "react"
import { BrowserRouter, Route, Routes } from "react-router-dom"


import Header from "./composant/Header"
import Main from "./composant/Main"
import Footer from "./composant/Footer"
import ScrollToTop from "./composant/ScrollToTop"


import A_propos_de_lecole from "./pages/A_propos_de_lecole"
import  Presentation  from "./pages/Presentation"
import Inscription from "./pages/Inscription"
import Connexion from "./pages/Connexion"
import  Contact  from "./pages/Contact"
import Panier from "./pages/Panier"






function App() {




  return (

    <BrowserRouter>
      <Header />


      <Routes>

        <Route path="/" element={<Main/>}/>
        <Route path="/presentation" element={<Presentation/>}/>
        <Route path="/a_propos_de_l'école" element={<A_propos_de_lecole/>}/>
        <Route path="/contact" element={<Contact/>}/>
        <Route path="/inscription" element={<Inscription/>}/>
        <Route path="/connexion" element={<Connexion/>}/>
        <Route path="/panier" element={<Panier/>}/>

      </Routes>
    




      <Footer />
      <ScrollToTop />

    </BrowserRouter>



  )


}

export default App