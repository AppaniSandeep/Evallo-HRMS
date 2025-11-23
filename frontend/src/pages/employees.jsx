import { useEffect, useState } from "react";
import api from "../services/api";

export default function Employees () {
    const [employees, setEmployees] = useState([]);
    
    useEffect(() => {
        api.get('/employees').then(res => setEmployees(res.data));
    },[]);

    return (
        <div>
            <h2>Employees</h2>
            {employees.map(emp => (
                <div key={emp.id}>{emp.first_name}{emp.last_name}</div>    
            ))}
        </div>
    );
}
