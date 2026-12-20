import { useState } from "react";
import { useNavigate } from "react-router-dom"; 
import { createExpense } from "./Services";

function Home(){

    const navigate=useNavigate();
    const[expense,setExpense]=useState({
        amount:0,
        description:'',
        title:'',
        category:'',
        paymentMode:'',
        expenseDate:'',
        merchantName:'',
        location:'',
    }); 

    // Arrow function
    const handleChange=(e)=>{
        setExpense({...expense,[e.target.name]:e.target.value}); 
    };

    const save=()=>{
        createExpense(expense);
        navigate("/get");
    }
    return(
        <div>
            <h2>Expense Tracking - Insert</h2>
            <form>
                <div className="row">

                    <div className="col-md-6 mb-3">
                        <label className="form-label">Amount</label>
                        <input type="text" name="amount"
                            className="form-control"
                            onChange={handleChange}
                            placeholder="Enter amount" />
                    </div>

                    <div className="col-md-6 mb-3">
                        <label className="form-label">Title</label>
                        <input type="text" name="title"
                            className="form-control"
                            onChange={handleChange}
                            placeholder="Enter title" />
                    </div>

                    <div className="col-md-6 mb-3">
                        <label className="form-label">Description</label>
                        <input type="text" name="description"
                            className="form-control"
                            onChange={handleChange}
                            placeholder="Enter description" />
                    </div>

                    <div className="col-md-6 mb-3">
                        <label className="form-label">Category</label>
                        <input type="text" name="category"
                            className="form-control"
                            onChange={handleChange}
                            placeholder="Enter category" />
                    </div>

                    <div className="col-md-6 mb-3">
                        <label className="form-label">Payment Mode</label>
                        <input type="text" name="paymentMode"
                            className="form-control"
                            onChange={handleChange}
                            placeholder="Enter payment mode" />
                    </div>

                    <div className="col-md-6 mb-3">
                        <label className="form-label">Expense Date</label>
                        <input type="date" name="expenseDate"
                            className="form-control"
                            onChange={handleChange} />
                    </div>

                    <div className="col-md-6 mb-3">
                        <label className="form-label">Merchant Name</label>
                        <input type="text" name="merchantName"
                            className="form-control"
                            onChange={handleChange}
                            placeholder="Enter merchant name" />
                    </div>

                    <div className="col-md-6 mb-3">
                        <label className="form-label">Location</label>
                        <input type="text" name="location"
                            className="form-control"
                            onChange={handleChange}
                            placeholder="Enter location" />
                    </div>

                </div>

                <div className="d-grid mt-3">
                    <button type="button"
                        onClick={save}
                        className="btn btn-primary btn-lg">
                        Submit Expense
                    </button>
                </div>
            </form>
        </div>
    )
}

export default Home;