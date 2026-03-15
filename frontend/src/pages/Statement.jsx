import { useEffect,useState,useContext } from "react";
import API from "../api";
import { AuthContext } from "../context/AuthContext";

const Statement = () => {

  const [transactions,setTransactions] = useState([]);

  const { token } = useContext(AuthContext);

  useEffect(()=>{

    API.get("/account/statement",{
      headers:{
        Authorization:`Bearer ${token}`
      }
    }).then(res=>{
      setTransactions(res.data);
    });

  },[]);

  return(

    <div className="dashboard">

      <h2>Account Statement</h2>

      <table>

        <thead>

          <tr>
            <th>Date</th>
            <th>Type</th>
            <th>Amount</th>
            <th>Sender</th>
            <th>Receiver</th>
          </tr>

        </thead>

        <tbody>

        {transactions.map(t=>(
          <tr key={t.id}>

            <td>{new Date(t.created_at).toLocaleDateString()}</td>

            <td className={t.transaction_type==="credit"?"credit":"debit"}>
              {t.transaction_type}
            </td>

            <td>₹{t.amount}</td>

            <td>{t.sender_id}</td>

            <td>{t.receiver_id}</td>

          </tr>
        ))}

        </tbody>

      </table>

    </div>
  );
};

export default Statement;