import"./Landing.css";
import Navbar from "../Navbar/Navbar";
import Home from "../Home/Home";
import About from "../About/About";
import Contact from "../Contact/Contact";
import Login from "../Login/Login";
import Register from "../Register/Register";
function Landing(){
    return(
        <>
        <h1>Hospital</h1>
        <Home/>
        <Contact/>
        <About/>
        <Login/>
        <Register/>
        </>

    );
}
export default Landing;
