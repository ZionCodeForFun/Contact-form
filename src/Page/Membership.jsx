import React from 'react'
 import styled from 'styled-components'
 import { FaRegUserCircle,FaFireAlt  } from "react-icons/fa";
 import { PiCrownLight } from "react-icons/pi";
const Membership = () => {
  return (
    <Membership_holder>
        <div className='container'>
            <article>
              <h1>Choose Your Perfect <span>Membership Plan</span></h1>
              <p>Select the membership that fits your lifestyle and fitness goals</p>
               <div className='btn'>
                <button>Monthly</button>
                <button>Annual</button>
               </div>
            </article>
               <section>
                  <div className='card'>
                      <div className='top'>
                        <i><FaRegUserCircle /></i>
                        <h3>Casual</h3>
                        <p>Perfect for occasional visits</p>
                          <h1>$50</h1>
                          <p>per month</p>
                      </div>
                         <div className='center'>
                            <p><span>✔</span>Full Facility Access</p>
                            <p><span>✔</span>Meal Plans Included</p>
                            <p><span>✔</span>10% Store Discounts</p>
                            <p><span>✔</span>Cancel Anytime</p>
                         </div>
                         <button>Get Started</button>
                  </div>
                  <div className='card2'>
                      <div className='top'>
                        <i><FaFireAlt /></i>
                        <h3>Addicted</h3>
                        <p>For the dedicated fitness enthusiast</p>
                          <h1>$150</h1>
                          <p>per month</p>
                      </div>
                         <div className='center'>
                            <p><span>✔</span>Full Facility Access</p>
                            <p><span>✔</span>Premium Meal Plans</p>
                            <p><span>✔</span>50% Store Discounts</p>
                            <p><span>✔</span>Cancel Anytime</p>
                         </div>
                         <button>Choose Plan</button>
                  </div>
                  <div className='card3'>
                      <div className='top'>
                        <i><PiCrownLight /></i>
                        <h3>Diehard</h3>
                        <p>Ultimate fitness experience</p>
                          <h1>$200</h1>
                          <p>per month</p>
                      </div>
                         <div className='center'>
                            <p><span>✔</span>Gourmet Meal Plans</p>
                            <p><span>✔</span>Meal Plans Included</p>
                            <p><span>✔</span>75% Store Discounts</p>
                            <p><span>✔</span>Cancel Anytime</p>
                         </div>
                         <button>Select Premium</button>
                  </div>
               </section>
          
        </div>
        
    </Membership_holder>
  )
}

export default Membership

const Membership_holder = styled.div `
    max-width: 100%;
    height: 100%;
    display: flex;
     justify-content: center;
    .container{
     width: 90%;
    height: 100%;
    display: flex;
     align-items: center;
     flex-direction: column;
     gap: 50px;
     article{
        display: flex;
        flex-direction: column;
        gap: 30px;
        align-items: center;
        h1{
            font-size: 40px;
            font-weight: lighter;
            letter-spacing: 2px;
            span{
                color: #4680FF;
            }
        }
        p{
            color: #565A6C;
        }
        .btn{
            display: flex;
            gap: 10px;
          button{
            padding: 10px 20px 10px 20px;
            background-color: #4680FF;
            color: white;
            border-radius: 30px;
            border: none;
            cursor: pointer;
          }
        }
     }
     section{
        max-width: 100%;
        height: 100%;
        display: flex;
        gap: 10px;
        .card{
         width: 300px;
         height: 80vh;
         background-color: #FFFFFF;
         display: flex;
         flex-direction: column;
         gap: 20px;
         .top{
            width: 100%;
            height: 40%;
             
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 10px;
            i{
                font-size: 50px;
                  color: #00BCD4;
                   border-radius: 50px;
            }
            h1{
                font-size: 40px;
            }
            h3{
              color: #00BCD4;  
              letter-spacing: 2px;
            }
            p{
               color: #565A6C  
            }
         }
            .center{
                display: flex;
                flex-direction: column;
                padding-left: 20px;
                 width: 100%;
                 height: 35%;
                 gap: 15px;
                  color: #565A6C;
                 span{
                    background-color: #E6F8FB;
                     color: #00BCD4;
                     margin-right: 15px;
                     border-radius: 50px;
                     font-weight: lighter;
                     font-size: 10px;
                     padding: 7px;
                 }
            }
            button{
              display: flex;
           
              width: 80%;
              justify-content: center;
              padding:  16px 0;
              align-self: center;
              border-radius: 30px;
              border: none;
              color: #00BCD4;
              background-color: #E6F8FB;
            }button:hover{
                background-color:  #00BCD4;
                color: white;
            }
         }

        
        .card2{
         width: 300px;
         height: 80vh;
         background-color: #2750AB;
         display: flex;
         flex-direction: column;
         gap: 20px;
         .top{
            width: 100%;
            height: 40%;
             
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 10px;
            i{
                font-size: 50px;
                  color: white;
                   border-radius: 50px;
            }
            h1{
                font-size: 40px;
                color: white;
            }
            h3{
              color: white;  
              letter-spacing: 2px;
            }
            p{
               color: white;  
            }
         }
            .center{
                display: flex;
                flex-direction: column;
                padding-left: 20px;
                 width: 100%;
                 height: 35%;
                 gap: 15px;
                  color: white;
                 span{
                    background-color: white;
                     color: #2750AB;
                     margin-right: 15px;
                     border-radius: 50px;
                     font-weight: lighter;
                     font-size: 10px;
                     padding: 7px;
                 }
            }
            button{
              display: flex;
           
              width: 80%;
              justify-content: center;
              padding:  16px 0;
              align-self: center;
              border-radius: 30px;
              border: none;
              color: #2750AB;
              background-color: white;
            }button:hover{
                background-color:  #ccc9c9;
                
            }
         

        }
        .card3{
         width: 300px;
         height: 80vh;
         background-color: #FFFFFF;
         display: flex;
         flex-direction: column;
         gap: 20px;
         .top{
            width: 100%;
            height: 40%;
              display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 10px;
            i{
                font-size: 50px;
                  color: #4CAF50;
                  background-color: #EDF7EE;
                  border-radius: 50px;
            }
            h1{
                font-size: 40px;
                
            }
            h3{
              color: #4CAF50; 
              letter-spacing: 2px;
            }
            p{
               color: #565A6C  
            }
         }
            .center{
                display: flex;
                flex-direction: column;
                padding-left: 20px;
                 width: 100%;
                 height: 35%;
                 gap: 15px;
                  color: #565A6C;
                 span{
                   background-color: #EDF7EE;
                     color: #4CAF50;
                     margin-right: 15px;
                     border-radius: 50px;
                     font-weight: lighter;
                     font-size: 10px;
                     padding: 7px;
                 }
            }
            button{
              display: flex;
              
              width: 80%;
              justify-content: center;
              padding:  16px 0;
              align-self: center;
              border-radius: 30px;
              border: none;
              color:  #4CAF50;
              background-color: #EDF7EE;
            }button:hover{
                background-color: #4CAF50; 
                color: white;
            }
         }

        }
        
     }

    
` 