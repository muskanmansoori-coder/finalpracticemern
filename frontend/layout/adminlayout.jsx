import { Navigate, NavLink, Outlet } from "react-router-dom";
import { GrServices } from "react-icons/gr";
import { IoHomeOutline } from "react-icons/io5";
import { TiMessages } from "react-icons/ti";
import { FiUsers } from "react-icons/fi";
import { useAuth } from "../store/Auth";




export const Adminlayout = () => {
  const {user, loading}=useAuth();


console.log("userrrrrrrrrrrrrr", user?.isAdmin);
if(loading){
  return <h1 style={{ color: "black" }}>Loading......</h1>;
}
if(!user.isAdmin){
  return <Navigate to="/"/>
}
  return (
 <>
    <header className="header adm">
     

     <nav className="navbar">
     <NavLink to="/admin/contacts"><TiMessages/> Contacts</NavLink>
     <NavLink to="/admin/users"><FiUsers/> Users</NavLink>
       <NavLink to="/" > <IoHomeOutline /> Home</NavLink>
      <NavLink to="/services"><GrServices /> Services</NavLink> 
       </nav>
    
   </header>
      <Outlet/>
 </>
  );
};

