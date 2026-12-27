import { createContext, useContext, useEffect, useState } from "react";

export const AuthContext=createContext();

export const AuthProvider=({children})=>{
    const[token,setToken]=useState(localStorage.getItem("token"));
    const[loading, setLoading]=useState(true)
    const[user, setUser]=useState("");
    const[servicesData,setServicesData] = useState([])
//storeTokenInLS
    const storeTokenInLS = (serverToken) =>{
        setToken(serverToken)
return localStorage.setItem("token",serverToken)
    }
    //isloggedIn
    let isloggedIn= !!token;
    //logoutUser
    const  logoutUser = () => {
setToken("");
localStorage.removeItem("token");
    }
    //jwt authentication currently login user
    const AuthenticatedUser = async() => {
        
        try {
            setLoading(true);
            const response=await fetch("https://finalpracticemern-1.onrender.com/api/authenticated/user",{
                method:"GET",
                headers:{
                    "Authorization":`Bearer ${token}`
                }
            });
            console.log("currentuserresponse:",response);
            const currentuserData=await response.json();
            console.log("currentuserData",currentuserData.data);
            if(response.ok){
setUser(currentuserData.data);
setLoading(false);
            }else{
                alert("user is not found");
                setLoading(false);
            }
            
        } catch (error) {
            console.log(error);
           
        }
    }
    //getServiceData
    const getServiceData = async() => {
        try {
            const response = await fetch("https://finalpracticemern-1.onrender.com/api/data/services",{
                method:"GET",
            
            });
            console.log("serRes:", response);
            
            const serData=await response.json();
            console.log("serData",serData.data);
            if(response.ok){
                setServicesData(serData.data);
            }else{
                console.log("service data is not found");
                
            }
            
        } catch (error) {
            console.log(error);
            
        }
    }
    useEffect(()=>{
        AuthenticatedUser();
        getServiceData()
    },[])
    return(
        <AuthContext.Provider value={{storeTokenInLS,logoutUser,isloggedIn, user,servicesData,token, loading}}>
{children}
        </AuthContext.Provider>
    )
}


export const useAuth = () =>{
    const authContextValue=useContext(AuthContext);
    if(!authContextValue){
        throw new Error("useAuth is used Outside of the Provider")
    };
    return authContextValue;
}