// import"./Login.css";
// function Login(){
//     return(
//         <>
//         <div className="Login">
//             <input type="text" id="username" name="Username" placeholder="Username"></input><br></br>
//             <input type="text" id="password" name="Password" placeholder="Password"></input><br></br>
//             <button onClick="Login()">Login</button>
//         </div>
//         </>
//     )
// }
// export default Login;
export default function Login({ onLogin }) {
  return (
    <>
      <label>Email</label><br />
      <input type="email" placeholder="Enter your email" /><br />

      <label>Password</label><br />
      <input type="password" placeholder="Enter your password" /><br />

      <button onClick={onLogin}>Submit</button>
      <br />
      <button>New user? Register</button>
    </>
  );
}