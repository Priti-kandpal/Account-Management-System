import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import "../styles/style.css";

const Signup = () => {

const navigate = useNavigate();

const [name,setName] = useState("");
const [email,setEmail] = useState("");
const [password,setPassword] = useState("");
const [loading,setLoading] = useState(false);

const handleSignup = async (e) => {

e.preventDefault();

setLoading(true);

try {

const res = await API.post("/auth/signup",{
name:name,
email:email,
password:password
});

alert("Account created successfully");

navigate("/login");

} catch (error) {

console.log("Signup error:",error.response?.data);

alert(error.response?.data?.message || "Signup Failed");

}

setLoading(false);

};

return (

<div className="auth-container">

<div className="auth-card">

<h2>Create Account</h2>

<p className="subtitle">
Start managing your account securely
</p>

<form onSubmit={handleSignup}>

<input
type="text"
placeholder="Full Name"
value={name}
onChange={(e)=>setName(e.target.value)}
required
/>

<input
type="email"
placeholder="Email Address"
value={email}
onChange={(e)=>setEmail(e.target.value)}
required
/>

<input
type="password"
placeholder="Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
required
/>

<button type="submit" className="btn-primary">

{loading ? "Creating..." : "Sign Up"}

</button>

</form>

<p className="auth-link">

Already have an account?  

<span onClick={()=>navigate("/login")}>
 Login
</span>

</p>

</div>

</div>

);

};

export default Signup;