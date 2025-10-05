import { useEffect, useState } from "react";

function PlayerDetails({ teamId, teamName }) {
    const [players, setPlayers] = useState([]);
    const [loading, setLoading] = useState(true);

    async function FetchTeamPlayers() {
        if (!teamId) return;

        const url = `https://cricbuzz-cricket.p.rapidapi.com/teams/v1/${teamId}/players`;
        const options = {
            method: 'GET',
            headers: {
                'x-rapidapi-key': '3820c20e6cmshd9d27636f25715fp113b79jsn28194a52c228',
                'x-rapidapi-host': 'cricbuzz-cricket.p.rapidapi.com'
            }
        };

        try {
            let response = await fetch(url, options);
            let result = await response.json();
            console.log(`Players for team ${teamId}:`, result);
            setPlayers(result.player || []);
        } catch (error) {
            console.error("Error fetching team players:", error);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        FetchTeamPlayers();
    }, [teamId]);

    if (loading) return <p>Loading players for {teamName}...</p>;

    return (
        <div>
            <h2>{teamName}</h2>
            {players.length === 0 ? (
                <p>No players found</p>
            ) : (
                players.map((p) => (
                    <div key={p.id}>
                        {p.name} – {p.role}
                    </div>
                ))
            )}
        </div>
    );
}

export default PlayerDetails;
