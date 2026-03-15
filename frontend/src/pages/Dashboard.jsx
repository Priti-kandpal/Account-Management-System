import { useEffect,useState,useContext } from "react";
import API from "../api";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {

  const [balance,setBalance] = useState(0);

  const { token, logout } = useContext(AuthContext);

  const navigate = useNavigate();

  useEffect(()=>{

    API.get("/account/balance",{
      headers:{
        Authorization:`Bearer ${token}`
      }
    }).then(res=>{
      setBalance(res.data.balance);
    });

  },[]);

  return(

    <div className="dashboard">

      <div className="nav">

        <h2>Dashboard</h2>

        <button onClick={()=>{
          logout();
          navigate("/login");
        }}>
        Logout
        </button>

      </div>

      <h3>Balance : ₹{balance}</h3>

      <br/>

      <button onClick={()=>navigate("/send")}>
      Send Money
      </button>

      <br/><br/>

      <button onClick={()=>navigate("/statement")}>
      Account Statement
      </button>

    </div>
  );
};

export default Dashboard;