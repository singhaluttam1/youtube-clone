import { createSlice } from "@reduxjs/toolkit";

const channelSlice= createSlice({
    name:"channel",
    initialState:{
        currentChannel:null,
        loading:false,
        error:null,
        // setVideoTitle:null,
    },
    reducers:{
        setChannel:(state,action)=>{
            state.currentChannel=action.payload
        },
        setLoading:(state,action)=>{
            state.loading=action.payload
        },
        setError:(state,action)=>{
            state.error=action.payload
            state.loading=false

        },
        // setVideoTitle:(state,action)=>{
        //     state.videoTitle=action.payload
        // }
    }
})
export const {setChannel,setLoading,setError}=channelSlice.actions
export default channelSlice.reducer