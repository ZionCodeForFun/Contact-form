import React, { useState } from 'react'
import styled from 'styled-components'
import { FaMarsStrokeUp } from "react-icons/fa6";
import { useNavigate, useParams } from 'react-router-dom';

const SideBar = () => {
   const { userName } = useParams();
   const nav = useNavigate();
   const [active, setActive] = useState("Dashboard");

   const handleClick = (name, path) => {
      setActive(name);
      nav(path);
   };

   return (
    <Side_holder>
        <header><i><FaMarsStrokeUp /></i><h3>Admindek</h3></header>
        <SideBar_contents>
           <nav className='nav_holder'>
            <p>NAVIGATION</p>
            <NavContents 
              active={active === "Dashboard"} 
              onClick={() => handleClick("Dashboard", `/Dashboard2/${userName}`)}
            >
              Dashboard
            </NavContents>

            <NavContents 
              active={active === "Layouts"} 
              onClick={() => handleClick("Layouts", `/Dashboard2/${userName}/Layout`)}
            >
              Layouts
            </NavContents>

            <NavContents>
              Widget
            </NavContents>

             <p>ADMIN PANEL</p>
             <NavContents 
              active={active === "Membership"} 
              onClick={() => handleClick("Membership", `/Dashboard2/${userName}/Membership`)}
             >
              Membership
             </NavContents>

             <NavContents>Helpdesk</NavContents>
             <NavContents>Invoice</NavContents>

             <p>UI COMPONENTS</p>
              <NavContents>Basic</NavContents>
              <NavContents>Advanced</NavContents>
              <NavContents>Animation</NavContents>
              <NavContents>Icons</NavContents>

              <p>Forms</p>
              <NavContents>Form Elements</NavContents>
              <NavContents>Form plugins</NavContents>
              <NavContents>Text Editor</NavContents>
              <NavContents>Form Layouts</NavContents>
              <NavContents>File Upload</NavContents>
              <NavContents>Wizard</NavContents>
              <NavContents>Form Validation</NavContents>
              <NavContents>Image Cropper</NavContents>
         </nav> 
        </SideBar_contents>
    </Side_holder>
    
  )
}

export default SideBar

const Side_holder = styled.div`
      
       header{
           position: fixed;
           width: 100%;
           display: flex;
           position: relative;
           height: 11vh;
           align-items: center;
           gap: 13px;
           z-index: 5;
           margin-left: 20px;
         
         i{
            padding: 12px;
            background-color: #4680FF;
            border-radius: 10px;
            cursor: pointer;
            color: white;
        }
        h3{
            color: white;
            font-weight: lighter;
            cursor: pointer;
        }

     }
`
const SideBar_contents = styled.div`
     max-width :100% ;
     height: 100vh;
     
     .nav_holder{
        display: flex;
        flex-direction: column;
       
        p{
            font-size: 13px;
            color: white;
            padding: 10px
        }
     }

`
const NavContents = styled.div`
    max-width: 100%;
    padding: 12px;
    display: flex;
    cursor: pointer;
    color: ${({active})=>(active? "#ddd9d9": "#888790")};
    background-color: ${({active})=>(active? "#13212F": "transparent")};
     
    &:hover{
        background-color: #13212F;
        color: #ddd9d9;
    }
`
