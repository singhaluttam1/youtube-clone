import React, { useEffect } from 'react'
import ChatMessage from './ChatMessage'
import { useDispatch, useSelector } from 'react-redux'
import { addMessage } from '../utils/chatSlice'
import {generateRandomNames , generateString} from "../utils/helper"
const LiveChat = () => {
    const dispatch=useDispatch()
    const chatMessages=useSelector(store=>(store.chat.messages))
    useEffect(()=>{
        const i= setInterval(()=>{
            //Api Pooling
            dispatch(addMessage({
                name:generateRandomNames(),
                message:generateString(20)
            }))
            console.log("Pooling")
        },200)
        return()=> clearInterval(i)
    },[])
    return (
        <div className='h-[500px] overflow-y-auto flex flex-col-reverse shadow-md rounded-lg p-4 bg-slate-100 '>
            {chatMessages.map((c,index)=><ChatMessage key={index} name={c.name} message={c.message}/>)}
        </div>
    )
}

export default LiveChat
