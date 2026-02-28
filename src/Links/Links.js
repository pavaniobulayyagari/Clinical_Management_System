import {Routes,Route} from "react-router-dom";
import Home from "../Home/Home";
import About from "../About/About";
import Contact from "../Contact/Contact";
import Login from "../Login/Login";
import Register from "../Register/Register";

export default function Links(){
    return(
        <>
        
        <Routes>
                <Route path="/about" element={<About/>}></Route>
                <Route path="/home" element={<Home/>}></Route>
                <Route path="/Contact" element={<Contact/>}></Route>
                <Route path="/Login" element={<Login/>}></Route>
                <Route path="/Register" element={<Register/>}></Route>

        </Routes>
        </>
    )
}