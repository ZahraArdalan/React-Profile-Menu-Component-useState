import {useState} from "react";
import profile from "../assets/profile.png";  // یک پوشه بالاتر بری تا به assets برسی
import "../styles/MenuProfile.css";




const MenuProfile=()=> {
    const[isOpen,setIsOPEN]=useState(false)
    const handelToggle=()=>{
        setIsOPEN(!isOpen)
    }
  

  return (
    
      <div className="profil-menu-container">
        <div className="avatar" onClick={handelToggle}>
            <img src={ profile} alt="profil user"/>

        </div>
        {isOpen && (
            <div className="menu-dropdown">
            <div className="menu-header">
                <strong >user</strong>
                <small>user@gmail.com</small>

            </div>
            <ul>
                <li>
                    my profile
                </li>
                 <li>
                    setting
                </li>
                 <li>
                    log out
                </li>
            </ul>

        </div>
        )}
        

      </div>
        
   
  )
}

export default MenuProfile