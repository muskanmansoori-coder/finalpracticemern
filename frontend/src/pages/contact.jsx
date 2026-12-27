import { useState } from "react"
import { toast } from "react-toastify";
import { useAuth } from "../../store/Auth";

export const Contact = () => {
   
    const [cont, setCont]=useState({
        username:"",
        email:"",
       message:""
    })
    //user
    const {user}=useAuth();
    const [userData,setUserData]=useState(true);

    if(user && userData){
      setCont({
        username:user.username,
        email:user.email,
       message:""
      });
      setUserData(false)
    }
    //handleChange
    const handleChange = (e) =>{
        const name=e.target.name;
        const value=e.target.value;
        setCont({
            ...cont,
            [name]:value
        })
    }
         //handleSubmit
    const handleSubmit = async(e) => {
        e.preventDefault();
        console.log("cont",cont);
        
        try {
            const response=await fetch("https://finalpracticemern-1.onrender.com/api/msg/contact",{
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify(cont)
            });
            console.log("cont-res",response);
            const cont_data=await response.json();
            console.log("cont_data",cont_data);
            if(response.ok){
                toast.success("message send  successfully");
        setCont({
            username:"",
                email:"",
           message:""
        });
        
            }else{
                toast.error(cont_data.extraDetails? cont_data.extraDetails :cont_data.msg);
            }
            
        } catch (error) {
            console.log(error);
            
        }
            }
            
    return(
        <>
        <section className="home-section">
        <main className="home-main">
            <div className="home-container">
            <div className="home-image">
                <img src="/images/merncontact.png" alt="home1image"/>
                </div>
             <div className="reg-content">
               

                <h1 className="reg-title">Contact Us</h1>
                <form autoComplete="off" onSubmit={handleSubmit}>
                <div className="reg-div">
                    <label htmlFor="username">Username:</label>
                    <input type="text" name="username" value={cont.username} onChange={handleChange} autoComplete="off" id="username" placeholder="Enter Your name" />
                </div>

                <div className="reg-div">
                    <label htmlFor="email">Email:</label>
                    <input type="text" name="email" value={cont.email} onChange={handleChange} id="email" placeholder="Enter Your email" />
                </div>
                <div className="reg-div">
                    <label htmlFor="message">Message:</label>
                    <textarea
    name="message"
    id="message"
    rows="5" 
    value={cont.message}
    onChange={handleChange}
    placeholder="Enter your message..."
    required
  ></textarea>
                </div>
              
<button className="reg-btn" type="submit">Send</button>
                </form>
               
                </div>

            
            </div>
        </main>
 
    </section>
    <div className="con-frame">
    <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d112333.62510316257!2d79.33953794311743!3d28.376205066146987!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39a007334d02998d%3A0x5b9d44cf31ee87f!2sBareilly%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1798094274274!5m2!1sen!2sin" width="600" height="450"  allowFullScreen="" loading="lazy" referrerPolicy="strict-origin-when-cross-origin"></iframe>
    </div>
    </>
    )
}