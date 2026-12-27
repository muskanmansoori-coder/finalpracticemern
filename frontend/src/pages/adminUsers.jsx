import { useEffect, useState } from "react"
import { useAuth } from "../../store/Auth"
import { toast } from "react-toastify";
import { Link } from "react-router-dom";


export const Adminusers = () =>{

    const[users,setUsers]=useState([]);
    const {token} =useAuth();
    console.log("token:======================", token);
    const getAdminusers = async() => {
       try {
        const response = await fetch("https://finalpracticemern-1.onrender.com/api/admin/adminusers",{
            method:"GET",
            headers:{
                "Authorization":`Bearer ${token}`
            }
        })
        console.log("adminusers", response);
        const adminusers_data=await response.json();
        console.log("adminusers_data", adminusers_data);
        if(response.ok){
setUsers(adminusers_data.data);
        }else{
            console.log("error in adminusers");
            
        }
        
       } catch (error) {
        console.log(error);
        
       }
    }
    //handleClick
    const handleClick = async(id) => {
try {
    const res=await  fetch(`https://finalpracticemern-1.onrender.com/api/admin/adminusers/delete/${id}`,{
        method:"DELETE",
        headers:{
            "Authorization":`Bearer ${token}`
        }
    });
    console.log("deleteduser",res);
    const deleteuserData=await res.json();
    console.log("deleteuserData",deleteuserData);
    if(res.ok){
        getAdminusers();
toast.success("user deleted successfully");

    }else{
        toast.error(deleteuserData.extraDetails?deleteuserData.extraDetails:deleteuserData.msg)
    }
    
} catch (error) {
    console.log(error);
    
}
    }
    useEffect(()=>{
        getAdminusers();
    },[])
    return(
     <div className="usersData">
        <table>
            <thead>
                <tr>
                    <th>Username</th>
                    <th>Email</th>
                    <th>Phone</th>
            
                    <th>Update</th>
                    <th>Delete</th>
                </tr>
            </thead>
            <tbody>
                {
                    users.map((allusers, index)=>{
return(

     <tr key={index}>
    <td>{allusers.username}</td>
    <td>{allusers.email}</td>
    <td>{allusers.phone}</td>
   
    <td><Link to={`/admin/users/${allusers._id}/edit`} className="updbtn">Update</Link></td>
    <td><button className="dltbtn" onClick={()=>handleClick(allusers._id)}>Delete</button></td>
</tr>
  
      
)              })
                }
            </tbody>
        </table>
     </div>
    )
}