import { useEffect, useState } from "react";
import { delExpense, getExpenses } from "./Services";
import { useNavigate } from "react-router-dom";



function GetData(){
    const navigate=useNavigate();
    const[expenses,setExpense]=useState([]);
    const loadData=async()=>{
        const result=await getExpenses();
        setExpense(result.data);
    };

    useEffect(()=>{
        loadData();
    },[]);

    const del=async(expenseId)=>{
        await delExpense(expenseId);
        loadData();
    };
    return(
        <div>
            <h2>GET DATA COMPONENT</h2>
            <table className="table table-striped">
                <thead>
                    <tr>
                    <th>eid</th>
                    <th>title</th>
                    <th>description</th>
                    <th>category</th>
                    <th>amount</th>
                    <th>payment mode</th>
                    <th>expense Date</th>
                    <th>merchant Name</th>
                    <th>location</th>
                    <th>Action</th>
                    </tr>
                </thead> 
                
                <tbody>
                    
                    {expenses.map(e=>(
                        <tr key={e.expenseId}>
                            <td>{e.expenseId}</td>
                            <td>{e.title}</td>
                            <td>{e.description}</td>
                            <td>{e.category}</td>
                            <td>{e.amount}</td>
                            <td>{e.paymentMode}</td>
                            <td>{e.expenseDate}</td>
                            <td>{e.merchantName}</td>
                            <td>{e.location}</td>
                            <td><button type="button" className="btn btn-primary" onClick={()=>navigate(`/edit/${e.expenseId}`)}>Edit</button></td>
                        
                            <td><button type="button" className="btn btn-danger" onClick={()=>del(e.expenseId)}>Delete</button></td>
                        </tr>
                    ))}
                </tbody> 
            </table>
        </div>
    );
}

export default GetData;