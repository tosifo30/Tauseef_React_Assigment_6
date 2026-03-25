import React, { useState } from 'react'

const BgChangeEvent = () => {

   const [bgChange,setBgChange]=useState()

     const generateColor = () => {
        const picker=Math.floor(Math.random()*900000)
    const randomColor =
      "#" + picker
    setBgChange(randomColor);
  };





  return (
    <div className='w-[100%] h-[100vh]' style={{ backgroundColor: bgChange }}>

        <button className='border rounded-xl py-3 px-6 mx-2 bg-green-500 hover:scale-105 transition' onClick={() => setBgChange("green")}>
            Green
        </button>

        <button className='border rounded-xl py-3 px-6 mx-2 bg-red-500 hover:scale-105 transition' onClick={()=>setBgChange("red")}>
            Red
        </button>

        <button className='border rounded-xl py-3 px-6 mx-2 bg-yellow-300 hover:scale-105 transition' onClick={()=>setBgChange('yellow')}> 
            Yellow
        </button>

         <button
        onClick={generateColor}
        className="px-6 py-3 bg-black text-white rounded-xl  hover:scale-105 transition"
      >
        Random Color
      </button>

    </div>
  )
}

export default BgChangeEvent