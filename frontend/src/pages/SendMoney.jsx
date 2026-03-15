import { useState,useContext } from "react";
import API from "../api";
import { AuthContext } from "../context/AuthContext";

const SendMoney = () => {

  const [receiverEmail,setReceiverEmail] = useState("");
  const [amount,setAmount] = useState("");

  const { token } = useContext(AuthContext);

  const transfer = async () => {

    try{

      await API.post("/account/transfer",
      {
        receiverEmail,
        amount
      },
      {
        headers:{
          Authorization:`Bearer ${token}`
        }
      });

      alert("Money Sent");

    }catch(error){
      alert("Transfer Failed");
    }
  };

  return(

    <div className="container">

      <h2>Send Money</h2>

      <input
      placeholder="Receiver Email"
      onChange={(e)=>setReceiverEmail(e.target.value)}
      />

      <input
      placeholder="Amount"
      onChange={(e)=>setAmount(e.target.value)}
      />

      <button onClick={transfer}>
      Transfer
      </button>

    </div>
  );
};

export default SendMoney;