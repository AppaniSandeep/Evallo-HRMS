import { useState } from "react";

export default function RegisterOrg() {
    const [orgName,setOrgName] = useState("");
    const [adminName, setAdminName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const register = async () => {
        const res = await api.post('/auth/register', {
            orgName, adminName, email, password
        });
        localStorage.setItem("token",res.data.token);
        window.location.href= '/employees';
        return (
            <div>
                <h2>Create Organisation</h2>
                <input placeholder="Org name" onChange={e => setOrgName(e.target.value)} value={orgName} />
                <input placeholder="Org name" onChange={e => setAdminName(e.target.value)} value={adminName} />
                <input placeholder="Org name" onChange={e => setEmail(e.target.value)} value={email} />
                <input placeholder="Org name" onChange={e => setPassword(e.target.value)} value={password} />
                <button onClick={register}>Register</button>
            </div>
        )
    }
}