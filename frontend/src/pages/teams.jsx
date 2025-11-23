import { useEffect, useState } from "react";

export default function Teams() {
    const [teams, setTeams] = useState([]);

    useEffect(() => {
        api.get("/teams").then(res => setTeams(res.data));
    },[]);

    return (
        <div>
            <h2>Teams</h2>
            {teams.map(t => (
                <div key={t.id}>{t.name}</div>
            ))}
        </div>
    )
}