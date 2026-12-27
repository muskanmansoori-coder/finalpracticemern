import { useState } from "react"
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useAuth } from "../../store/Auth";

export const Login = () => {
    const {storeTokenInLS}=useAuth()
    const navigate= useNavigate();
    const [user, setUser]=useState({
        email:"",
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
            const response=await fetch("https://finalpracticemern-1.onrender.com/api/auth/login",{
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify(user)
            });
            console.log("login-res",response);
            const login_data=await response.json();
            console.log("login_data",login_data);
            if(response.ok){
                toast.success("login successfully");
        setUser({
                email:"",
                password:"" 
        });
        storeTokenInLS(login_data.token)
        navigate("/")
            }else{
                toast.error(login_data.extraDetails? login_data.extraDetails :login_data.msg);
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
                <img src="/images/mernLogin.png" alt="home1image"/>
                </div>
             <div className="reg-content">
               

                <h1 className="reg-title">Login</h1>
                <form autoComplete="off" onSubmit={handleSubmit}>

                <div className="reg-div">
                    <label htmlFor="email">Email:</label>
                    <input type="text" value={user.email} onChange={handleChange} name="email" id="email" placeholder="Enter Your email" />
                </div>
                <div className="reg-div">
                    <label htmlFor="password">Password:</label>
                    <input type="password" value={user.password} onChange={handleChange} name="password"   autoComplete="new-password" id="password" placeholder="Enter Your password" />
                </div>
<button className="log-btn" type="submit">Login</button>
                </form>
               
                </div>

            
            </div>
        </main>
 
    </section>
    )
}