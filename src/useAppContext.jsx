import React, { useContext } from "react";
import { AppContext } from "./Context/AppContext";

const useAppContext=()=>{
    const context=useContext(AppContext)
    console.log("Context value:", context);
}

export default useAppContext;