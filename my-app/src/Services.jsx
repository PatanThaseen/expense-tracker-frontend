import axios from "axios";

export const createExpense=(expense)=>axios.post("http://localhost:9998/expense/create",expense);

export const getExpenses=()=>axios.get("http://localhost:9998/expense/getExpenses",)

export const delExpense=(expenseId)=>axios.delete(`http://localhost:9998/expense/del/${expenseId}`);

export const getExpense=(expenseId)=>axios.get(`http://localhost:9998/expense/getExpense/${expenseId}`);

export const updateExpense=(expenseId,expense)=>axios.put(`http://localhost:9998/expense/update/${expenseId}`,expense);
