// import"./Navbar.css";
// function Navbar({setPage}){
//     return(
//         <>
//         <div className="navbar">
//             <button onClick={()=>setPage("home")}>Home</button>
//             <button onClick={()=>setPage("contact")}>Contact</button>
//             <button onClick={()=>setPage("about")}>About</button>
//             <button onClick={()=>setPage("Login")}>Login</button>
//             <button onClick={()=>setPage("Register")}>Register</button>
//         </div>
//         </>
//     );
// }
// export default Navbar;
import"./Navbar.css";
import { Link } from "react-router-dom";
function Navbar() {
  return (
    <div className="nav">
      <Link to="/home"><p>Home</p></Link>
      <Link to="/about"><p>About</p></Link>
      <Link to="/contact"><p>Contact</p></Link>
      <Link to="/login"><p>Login</p></Link>
      <Link to="/register"><p>Register</p></Link>
    </div>
  );
}

export default Navbar;