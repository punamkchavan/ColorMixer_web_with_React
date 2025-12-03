import "./css/style.css"
import { useState } from "react"



export default function App(){
  
  const colors=JSON.parse(localStorage.getItem("color"))
  const [r,setR]=useState(colors && colors.r?colors.r:0);
  const [g,setG]=useState(colors && colors.g?colors.r:0);
  const [b,setB]=useState(colors && colors.b?colors.r:0);

  const save=()=>{
    console.log("Saved")

    localStorage.setItem("color",JSON.stringify({r,g,b}));
  }
  return(
    <>
    <div className="container">
      <h1>Color Mixer</h1>
      <div className="color-box" style={{ background: 'rgb('+r+','+g+','+b+')' }}>
      </div>
      <label htmlFor="">Red</label>
      < input type="range" min={0} max={255} value={r} onChange={(e)=>setR(e.target.value)}/>
      <br />
      <label htmlFor="">Green</label>
      < input type="range" min={0} max={255} value={g} onChange={(e)=>setG(e.target.value)}/>
      <br />
      <label htmlFor="">Blue</label>
      < input type="range" min={0} max={255} value={b} onChange={(e)=>setB(e.target.value)}/>
      <br />

      <button onClick={save}>Save Combination</button>
   
    </div>
    </>
  )
}