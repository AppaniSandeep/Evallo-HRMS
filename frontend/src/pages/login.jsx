import {useState} from "react";

import api from "../services/api";

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const login = async () => {
        const res = await api.post('/auth/login', {
            email,password
        });
        localStorage.setItem("token", res.data.token);
        window.location.href = '/employees';
    };
    return (
        <div>
            <h2>Login</h2>
            <input placeholder="email" onChange={e => setEmail(e.target.value)} value={email} />
            <input placeholder="password" onChange={e => setPassword(e.target.value)} value={password} />
            <button onClick={login}>Login</button>
        </div>
    )
}