import React, { createContext, useMemo, useState } from "react";

export const AppContext=createContext(null)

export const AppProvider=({Children})=>{
    const[theme,setTheme]=useState("light")
    const[user,setUser]=useState({name:'siddharth',Roll:'Admin'})

    const ToggleTheme=()=>{
        setTheme((prev)=>prev==='light' ? 'dark':'light') 
    }
    const value=useMemo(()=>({
        theme,ToggleTheme,user,setUser
    }),[theme,user])

    return <AppContext.Provider value={value}>{Children}</AppContext.Provider>
}