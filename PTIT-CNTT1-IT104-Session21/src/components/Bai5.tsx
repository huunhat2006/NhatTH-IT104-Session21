import React from 'react'

const Bai5 = () => {
  return (
    <div className="w-[200px] h-[100px] bg-[#c1e7fb] relative pt-[15px] pl-[20px]">
        Relative parent
        <div className='w-[120px] h-[50px]  bg-[#4ba3e3] absolute bottom-0 left-0 p-[5px]'>Absolute child</div>
    </div>
  )
}

export default Bai5