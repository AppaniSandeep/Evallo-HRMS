import {Routes, Route} from "react-router-dom";
import Login from "./pages/login";
import RegisterOrg from "./pages/register";
import Employees from "./pages/employees";
import Teams from "./pages/teams";

import './App.css'
function App() {

  return (
    <div className="app">
      <Routes>
        <Route path="/login" element={<Login/>}/>
        <Route path="/register" element={<RegisterOrg/>}/>
        <Route path="/employees" element={<Employees/>}/>
        <Route path="/teams" element={<Teams/>}/>
      </Routes>
    </div>
  )
}

export default App
