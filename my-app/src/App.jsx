import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css"
import Home from './Home'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import GetData from "./GetData";
import EditExpense from "./EditExpense";

function App() {
  return (
    <div>
      <h1>React Component</h1>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/get" element={<GetData />} />
          <Route path="/edit/:expenseId" element={<EditExpense />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
