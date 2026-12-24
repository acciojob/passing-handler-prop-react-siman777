import React, { useState } from 'react'
import '../styles/Child.css'


const Selection = (props) => {
    const [color,Setcolor]=useState({});
    function handleClick(){
        props.applyColor(Setcolor);
    }
  return (
    <div className='box'>
        <div className="fix-box" onClick={handleClick} style={color}>
        </div>
    </div>
  )
}

export default Selection
