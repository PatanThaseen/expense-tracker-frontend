import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getExpense, updateExpense } from "./Services";

function EditExpense(){
    const {expenseId}= useParams();
    const[expense,setExpense]=useState({
        expenseId:0,
        amount:0,
        description:'',
        title:'',
        category:'',
        paymentMode:'',
        expenseDate:'',
        merchantName:'',
        location:'',
    });
    const loadData=async()=>{
        const result=await getExpense(expenseId);
        setExpense(result.data);
    };
    useEffect(()=>{
        loadData();
    },[]);
     
    const handleChange=(e)=>{
        setExpense({...expense,[e.target.name]:e.target.value})
    };

    const updating=async()=>{
        await updateExpense(expenseId,expense);
        navigate("/get");
    };

    const navigate=useNavigate();
    return(
       <div>
        <h2>Edit Component</h2>
        <div>
            <h2>Expense Tracking - Insert</h2>
            <form>
                <div className="row">

                    <div className="col-md-6 mb-3">
                        <label className="form-label">Amount</label>
                        <input type="text" name="amount"
                            className="form-control"
                            onChange={handleChange}
                            value={expense.amount}
                            placeholder="Enter amount" />
                    </div>

                    <div className="col-md-6 mb-3">
                        <label className="form-label">Title</label>
                        <input type="text" name="title"
                            className="form-control"
                            onChange={handleChange}
                            value={expense.title}
                            placeholder="Enter title" />
                    </div>

                    <div className="col-md-6 mb-3">
                        <label className="form-label">Description</label>
                        <input type="text" name="description"
                            className="form-control"
                            onChange={handleChange}
                            value={expense.description}
                            placeholder="Enter description" />
                    </div>

                    <div className="col-md-6 mb-3">
                        <label className="form-label">Category</label>
                        <input type="text" name="category"
                            className="form-control"
                            onChange={handleChange}
                            value={expense.category}
                            placeholder="Enter category" />
                    </div>

                    <div className="col-md-6 mb-3">
                        <label className="form-label">Payment Mode</label>
                        <input type="text" name="paymentMode"
                            className="form-control"
                            onChange={handleChange}
                            value={expense.paymentMode}
                            placeholder="Enter payment mode" />
                    </div>

                    <div className="col-md-6 mb-3">
                        <label className="form-label">Expense Date</label>
                        <input type="date" name="expenseDate"
                            className="form-control"
                            onChange={handleChange} 
                            value={expense.expenseDate}/>
                    </div>

                    <div className="col-md-6 mb-3">
                        <label className="form-label">Merchant Name</label>
                        <input type="text" name="merchantName"
                            className="form-control"
                            onChange={handleChange}
                            value={expense.merchantName}
                            placeholder="Enter merchant name" />
                    </div>

                    <div className="col-md-6 mb-3">
                        <label className="form-label">Location</label>
                        <input type="text" name="location"
                            className="form-control"
                            onChange={handleChange}
                            value={expense.location}
                            placeholder="Enter location" />
                    </div>

                </div>

                <div className="d-grid mt-3">
                    <button type="button"
                        onClick={updating}
                        className="btn btn-primary btn-lg">
                        update
                    </button>
                </div>
            </form>
        </div>
       </div> 
    );
}

export default EditExpense;
