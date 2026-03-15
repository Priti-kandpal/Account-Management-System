import { useState,useContext } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import { AuthContext } from "../context/AuthContext";

const Login = () => {

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const { login } = useContext(AuthContext);

  const navigate = useNavigate();

  const handleLogin = async () => {

    try{

      const res = await API.post("/auth/login",{
        email,
        password
      });

      login(res.data.token);

      navigate("/dashboard");

    }catch(error){
      alert("Login Failed");
    }
  };

  return (

    <div className="container">

      <h2>Login</h2>

      <input placeholder="Email"
      onChange={(e)=>setEmail(e.target.value)} />

      <input type="password"
      placeholder="Password"
      onChange={(e)=>setPassword(e.target.value)} />

      <button onClick={handleLogin}>Login</button>

    </div>
  );
};

export default Login;