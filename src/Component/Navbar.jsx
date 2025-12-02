import React from "react";
import useAppContext from "../useAppContext";

function Navbar()
{
  const{theme,user,ToggleTheme}=useAppContext()
  console.log("Navbar Theme:",theme);
    return(
        <>
        <h2>Welcome: {user.name}</h2>
         <button onClick={ToggleTheme}>Switch Theme (Current {theme})</button>
        </>
    )
}
export default Navbar; 