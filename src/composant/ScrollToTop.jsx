import React from 'react'
import "./ScrollToTop.css"

function ScrollToTop({scrollTo}) {




    const remontenHaut = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',

        })
    }

    return (

        <>


            <button type="button"  onClick={remontenHaut} className="scroll-to-top" id="scrollToTopBtn" aria-label="retour en haut de la page">
                <i className="fa-solid fa-arrow-up"></i>
            </button>






        </>
    )


}




  


export default ScrollToTop
