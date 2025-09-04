import React from 'react'

const NameInput  = ({inputType, onchange, value}) => {
  return (
    <div>
        <input 
        type={inputType} 
        placeholder='add your name'
        onChange={(e)=>onchange(e.target.value)}
        />
    </div>
  );
};

export default NameInput;
