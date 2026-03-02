import { useState } from "react";

function Booleano(){

    const [booleano,setBooleano] = useState(true)//Estado del booleano

    let colorTexto;
    let mensaje;

    if (booleano == true){

        colorTexto = "blue";
        mensaje = "El booleano es verdadero";
    }else{

            colorTexto = "red";
            mensaje = "El booleano es falso";
        }

        return(

            <div>
                <h3 style={{color: colorTexto}}>{mensaje}</h3>
                <button onClick={()=> setBooleano(!booleano)}>Cambiar booleano</button>
            </div>
        );
}

export default Booleano