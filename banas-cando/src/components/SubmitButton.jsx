import React from 'react'

const SubmitButton = ({label, type}) => {
  return (
    <div>
      <button className='py-2 font-[600] bg-[linear-gradient(90deg,rgba(115,215,255,1)_0%,rgba(168,0,160,1)_100%)] text-white rounded-full w-[100%]'
      type={type}>
        {label}
      </button>
    </div>
  )
}

export default SubmitButton
