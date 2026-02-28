import "./Register.css";
function Register() {
  return (
    <div className="register-container">
      <h2>Register</h2>
      <form>
        <input type="text" placeholder="Full Name" />
        <input type="email" placeholder="Email" />
        <input type="password" placeholder="Password" />
        <input type="password" placeholder="Confirm Password" />
        <button type="submit">Register</button>
      </form>
      <p>Already have an account? Login</p>
    </div>
  );
}
export default Register;
