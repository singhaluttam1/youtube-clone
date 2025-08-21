import React from 'react'

const ChatMessage = ({name,message}) => {
  return (

    <div className='flex items-center py-1'>
      <img 
      className='h-8 rounded-full'
      src="https://yt3.ggpht.com/ytc/AIdro_lMaG31N6SdaMEkagNlbn8Q7Ta3NV7eC2xhqpGF_MHoc-0=s48-c-k-c0x00ffffff-no-rj" 
      alt="user" />
      <span className='font-bold px-2'>{name}</span>
      <span>{message}</span>
    </div>
  )
}

export default ChatMessage
