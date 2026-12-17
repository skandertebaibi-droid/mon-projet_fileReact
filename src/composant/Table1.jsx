import React from 'react'

function table1() {
  return (
    <div>
        <table class="table1">
                    <caption>cours disponible</caption>
                    <thead >
                        <th rowspan="2">Dicipline</th>
                        <th>Style</th>
                        <th>inscription</th>
                    </thead>
        
                    <tbody>
                        <tr>
                            <td>Breakdance</td>
                            <td>
                                <img src="ASSETS/IMAG/bgirl image.webp" alt="cours breakdance"/>
                            </td>
                            <td>
                                <button type="button" class = "btnIncrit">Inscription</button>
                            </td>
        
        
                        </tr>
                        <tr>
                            <td>Powermoves</td>
                            <td>
                                <img src="ASSETS/IMAG/POWERMOVE.webp" alt="cours powermoves"/>
                            </td>
                            <td>
                                <button type="button" class = "btnIncrit">Inscription</button>
                            </td>
                        </tr>
                        <tr>
                            
                            <td>Tricking</td>
                            <td>
                                <span class="new_dis">new</span>
                                <img src="ASSETS/IMAG/tricking.webp" alt="cours tricking"/>
                            </td>
                            <td>
                                <button type="button"class = "btnIncrit" >Inscription</button>
                            </td>
                        </tr>
                        <tr >
                            <td>PROMOTION</td>
                            <td colspan="2">promotion de 20% sur la premiere année</td>
                        </tr>
                    </tbody>
                </table>
      
    </div>
  )
}

export default table1
