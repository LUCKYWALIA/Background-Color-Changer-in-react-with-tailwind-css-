import { useState } from 'react'


function Bgcahnger() {

const [color,setColor]=useState("black");

  return (


    <>
    <div className=' w-full h-screen duration-200' style={{backgroundColor:color}}>

     <h1>BACKGROUND CHANGER</h1>
     <div className='fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2'>

     <div className='flex flex-wrap justify-center gap-4 shadow-lg bg-white px-3 py-2 rounded-3xl'>
     <button  className='outline-none px-4 py-1 rounded-full text-white' style={{backgroundColor:"blue"}} onClick={()=>setColor("blue")}>BLUE</button>
      
           <button  className='outline-none px-4 py-1 rounded-full text-white' style={{backgroundColor:"red"}} onClick={()=>setColor("red")}>RED</button>

     <button  className='outline-none px-4 py-1 rounded-full text-white' style={{backgroundColor:"green"}} onClick={()=>setColor("green")}>GREEN</button>

     <button  className='outline-none px-4 py-1 rounded-full text-white' style={{backgroundColor:"olive"}} onClick={()=>setColor("olive")}>OLIVE</button>

     <button  className='outline-none px-4 py-1 rounded-full text-white' style={{backgroundColor:"pink"}} onClick={()=>setColor("pink")}>PINK</button>

     <button  className='outline-none px-4 py-1 rounded-full text-white' style={{backgroundColor:"cyan"}} onClick={()=>setColor("cyan")}>CYAN</button>

     <button  className='outline-none px-4 py-1 rounded-full text-white' style={{backgroundColor:"PURPLE"}} onClick={()=>setColor("purple")}>PURPLE</button>
</div>
     </div>
    </div>
    </>
  )
}

export default Bgcahnger
