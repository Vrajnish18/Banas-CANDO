import React from 'react'

const InputFields = ({type, placeholder, onChange}) => {
  return (
    <div>
      <input type={type} 
      placeholder={placeholder}
      onChange={onChange}
      className='w-[100%] focus:outline-none border-b-2 border-[#bfbfbf] mb-[20px] px-[5px] py-[10px]' />
    </div>
  )
}

export default InputFields
