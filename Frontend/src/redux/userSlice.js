import { createSlice } from "@reduxjs/toolkit";


const userSlice = createSlice({
    name: "user",
    initialState: {
        userData: null,
        currentCity:null,
        state:null,
        currentAddress:null,
        shopInMyCity:null,
        itemsInMyCity:null
    },
    reducers:{
        setUserData:(state,action)=>{
            state.userData=action.payload;
        },
        setcurrentCity:(state,action)=>{
            state.currentCity=action.payload;
        },
        setState:(state,action)=>{
            state.state=action.payload;
        },
        setCurrentAddress:(state,action)=>{
            state.currentAddress=action.payload;
        },
        setShopsInMyCity:(state,action)=>{
            state.shopInMyCity=action.payload;
        },
        setItemsInMyCity:(state,action)=>{
            state.itemsInMyCity=action.payload;
        }
    }
})

export const {setUserData,setcurrentCity,setState,setCurrentAddress,setShopsInMyCity,setItemsInMyCity}=userSlice.actions;
export default userSlice.reducer;