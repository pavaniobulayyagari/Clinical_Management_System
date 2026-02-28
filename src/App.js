// import './App.css';
// import Navbar from './Navbar/Navbar';
// import Home from './Home/Home';
// import About from './About/About';
// import Contact from './Contact/Contact';
// import Login from './Login/Login';
// import Register from './Register/Register';
// import { useState } from 'react';

// function App() {
//   const [page,setPage]=useState("home");
//   return (
//     <>
//     <div className='app'>
//       <Navbar setPage={setPage}/>
//       <div className='content'>     
//         {page==="home" && <Home/>}
//         {page==="about" && <About/>}
//         {page==="contact" && <Contact/>}
//         {page==="login" && <Login/>}
//         {page==="register" && <Register/>}
//       </div>
//     </div> 
//     </>

//   );
// }
// export default App;
import { useState } from "react";
import Links from "./Links/Links";
import Navbar from "./Navbar/Navbar";
import Login from "./Login/Login";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <>
      {isLoggedIn ? (
        <>
          <Navbar />
          <Links />
        </>
      ) : (
        <Login onLogin={() => setIsLoggedIn(true)} />
      )}
    </>
  );
}

export default App;