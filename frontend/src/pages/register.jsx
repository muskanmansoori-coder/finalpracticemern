import { useState } from "react"
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useAuth } from "../../store/Auth";


export const Register = () => {
    const {storeTokenInLS}=useAuth()
    const navigate= useNavigate();
    const [user, setUser]=useState({
        username:"",
        email:"",
        phone:"",
        password:""
    })
    
    //handleChange
    const handleChange = (e) =>{
const name=e.target.name;
const value=e.target.value;
setUser({
    ...user,
    [name]:value
})
    }
    //handleSubmit
    const handleSubmit = async(e) => {
e.preventDefault();
console.log("user",user);

try {
    const response=await fetch("https://finalpracticemern-1.onrender.com/api/auth/register",{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify(user)
    });
    console.log("reg-res",response);
    const reg_data=await response.json();
    console.log("reg_data",reg_data);
    if(response.ok){
        toast.success("register successfully");
setUser({
    username:"",
        email:"",
        phone:"",
        password:"" 
});
storeTokenInLS(reg_data.token);
navigate("/")

    }else{
        toast.error(reg_data.extraDetails? reg_data.extraDetails :reg_data.msg);
    }
    
} catch (error) {
    console.log(error);
    
}
    }
    return(
        <section className="home-section">
        <main className="home-main">
            <div className="home-container">
            <div className="home-image">
                <img src="/images/mernSignup.png" alt="home1image"/>
                </div>
             <div className="reg-content">
               

                <h1 className="reg-title">Register Now!</h1>
                <form autoComplete="off" onSubmit={handleSubmit}>
                <div className="reg-div">
                    <label htmlFor="username">Username:</label>
                    <input type="text" value={user.username} onChange={handleChange} name="username" autoComplete="off" id="username" placeholder="Enter Your name" />
                </div>

                <div className="reg-div">
                    <label htmlFor="email">Email:</label>
                    <input type="text" value={user.email} onChange={handleChange} name="email" id="email" placeholder="Enter Your email" />
                </div>
                <div className="reg-div">
                    <label htmlFor="password">Password:</label>
                    <input type="password" name="password" value={user.password} onChange={handleChange}   autoComplete="new-password" id="password" placeholder="Enter Your password" />
                </div>
                <div className="reg-div">
                    <label htmlFor="phone">Phone:</label>
                    <input type="text" name="phone" value={user.phone} onChange={handleChange} id="phone" placeholder="Enter Your phone" />
                </div>
<button className="reg-btn" type="submit">Register</button>
                </form>
               
                </div>

            
            </div>
        </main>
 
    </section>
    )
}