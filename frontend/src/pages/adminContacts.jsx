import { useEffect, useState } from "react"
import { toast } from "react-toastify";
import { useAuth } from "../../store/Auth";

export const Admincontacts = () =>{
    //handleClick
    const handleClick = async(id) => {
try {
const res= await fetch(`https://finalpracticemern-1.onrender.com/api/admin/admincontacts/delete/${id}`,{
    method:"DELETE",
    headers:{
        "Authorization":`Bearer ${token}`,
    }
});
const deletedCont=await res.json();
console.log("deletedCont",deletedCont);
if(res.ok){
    getContacts();
}

} catch (error) {
    console.log(error);
    
}
    }
    const[contactsdata, setContactsdata]=useState([]);
    const {token}=useAuth();
    const getContacts = async() => {
        try {
            const res= await fetch("https://finalpracticemern-1.onrender.com/api/admin/admicontacts",{
                method:"GET",
                headers:{
                    "Authorization":`Bearer ${token}`
                }
            });
            const contsData=await res.json();
            console.log("contsData", contsData);
            if(res.ok){

setContactsdata(contsData.data)
            }else{
                toast.error(contsData.extraDetails?contsData.extraDetails:contsData.msg)
            }
            
        } catch (error) {
            console.log(error);
            
        }
    }
    useEffect(()=>{
        getContacts();
    },[])
    return(
        <div className="condiv1">
            {contactsdata.map((allConts,index)=>{
                return(
                  <div className="singlecontact" key={index}>
                     <div className="avatar"><h1>{allConts.username.charAt(0).toUpperCase()}</h1></div>
                    <div className="conData">
                  <h2>Username: {allConts.username}</h2>
                  <h3>Email: {allConts.email}</h3>
                  <h4>Message: {allConts.message}</h4>
                    </div>
                    <button style={{ marginTop: "1rem" }} className="dltbtn" onClick={()=>handleClick(allConts._id)}>Delete</button>
                  </div>
                )
            })}
        </div>
    )
}