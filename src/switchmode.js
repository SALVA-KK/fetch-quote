import { useState,useEffect } from "react";
function SwitchMode(){
    const[dark,setdark] = useState(false)
    useEffect(()=>{
        document.body.style.backgroundColor = dark? "black":"white";
    },[dark])
    return(
        <div>
            <button style= {{
            
            }}onClick={()=>setdark(pre=>!pre)}>Switch Mode</button>
        </div>
    );
}
export default SwitchMode