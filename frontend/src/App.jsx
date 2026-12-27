import { About } from "./pages/about.jsx"
import {Home } from "./pages/home.jsx"
import {BrowserRouter,Routes, Route } from "react-router-dom"
import { Register } from "./pages/register.jsx"
import { Login } from "./pages/login.jsx"
import { Contact } from "./pages/contact.jsx"
import { Services } from "./pages/services.jsx"
import { Navbar } from "./components/Navbar.jsx"
import { Footer } from "./components/Footer.jsx"
import { Error } from "./pages/error.jsx"
import { Logout } from "./pages/logout.jsx"
import { Adminlayout } from "../layout/adminlayout.jsx"
import { Adminusers } from "./pages/adminUsers.jsx"
import { Admincontacts } from "./pages/adminContacts.jsx"
import { Getsingleuser } from "./pages/singleUser.jsx"

export const App = () => {
  return(
    <>
<BrowserRouter>
<Navbar/>
<Routes>
<Route path="/" element={<Home/>} />
<Route path="/about" element={<About/>} />
<Route path="/services" element={<Services/>} />
<Route path="/contact" element={<Contact/>} />

<Route path="/logout" element={<Logout/>} />
<Route path="/register" element={<Register/>} />
<Route path="/login" element={<Login/>} />

<Route path="*" element={<Error/>} />
<Route path="/admin" element={<Adminlayout/>} >
<Route path="users" element={<Adminusers/>} />
<Route path="users/:id/edit" element={<Getsingleuser/>} />
<Route path="contacts" element={<Admincontacts/>} />
</Route>
</Routes>
<Footer/>
</BrowserRouter>
</>
  )
}