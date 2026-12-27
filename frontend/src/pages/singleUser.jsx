import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../../store/Auth";
import { toast } from "react-toastify";

export const Getsingleuser = () => {
    const navigate=useNavigate()
    const[dataa, setDataa]=useState({
        username: "",
        email: "",
        phone: ""
    })
    const {token}=useAuth()
  const params= useParams();
  const id=params.id;
    //handleSubmit
    const handleSubmit = async(e) => {
e.preventDefault();
try {
    const id= params.id;
   const res=await fetch(`https://finalpracticemern-1.onrender.com/api/admin/adminusers/update/${id}`,{
    method:"PATCH",
    headers:{
        "Authorization":`Bearer ${token}`,
        "Content-Type":"application/json"
    },
    body:JSON.stringify(dataa)
   })
   const updateUser=await res.json();
   console.log("updateUser",updateUser);
   if(res.ok){
toast.success("update successfully");
navigate("/admin/users")
   }else{
    toast.error(updateUser.extraDetails?updateUser.extraDetails:updateUser.msg)
   }
   
} catch (error) {
    console.log(error);
    
}
    }
    //handlechange
    const handleChange = (e) =>{
        const name=e.target.name;
        const value=e.target.value;
        setDataa({
            ...dataa,
            [name]:value
        })
    }
    //Getsingleuser
    const singleuser = async(id) => {
try {
    const res= await fetch(`https://finalpracticemern-1.onrender.com/api/admin/adminusers/${id}`,{
        method:"GET",
        headers:{
            "Authorization":`Bearer ${token}`
        }
    })
  const sinuserData=await res.json();
  console.log("sinuserData",sinuserData.data);
  if(res.ok){
    setDataa(sinuserData.data)
  }
} catch (error) {
    console.log(error);
    
}
    }
    useEffect(()=>{
        singleuser(id)
    },[])
return(
    <section className="home-section">
    <main className="home-main">
        <div className="home-container">
       
         <div className="reg-content">
           

            <h1 className="reg-title">Update Informations</h1>
            <form autoComplete="off" onSubmit={handleSubmit}>
            <div className="reg-div">
                <label htmlFor="username">Username:</label>
                <input type="text" name="username" value={dataa.username}  onChange={handleChange} autoComplete="off" id="username" placeholder="Enter Your name" />
            </div>

            <div className="reg-div">
                <label htmlFor="email">Email:</label>
                <input type="text" name="email" value={dataa.email} onChange={handleChange}   id="email" placeholder="Enter Your email" />
            </div>
           
            <div className="reg-div">
                <label htmlFor="phone">Phone:</label>
                <input type="text" name="phone" value={dataa.phone} onChange={handleChange}   id="phone" placeholder="Enter Your phone" />
            </div>
            
          
<button className="reg-btn" type="submit">Update</button>
            </form>
           
            </div>

        
        </div>
    </main>

</section>
)
}