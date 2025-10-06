import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const PointTable = () => {

    let { seriesId } = useParams();
    console.log(seriesId);

    let [pointTable, setPointTable] = useState([]);

    let fetchingPointTable = async () => {
        const url = `https://cricbuzz-cricket.p.rapidapi.com/stats/v1/series/${seriesId}/points-table`;
        const options = {
            method: 'GET',
            headers: {
                'x-rapidapi-key': '3820c20e6cmshd9d27636f25715fp113b79jsn28194a52c228',
                'x-rapidapi-host': 'cricbuzz-cricket.p.rapidapi.com'
            }
        };

        try {
            const response = await fetch(url, options);
            const result = await response.json();
            console.log(result);
            setPointTable(result.pointsTable || []);
        } catch (error) {
            console.error(error);
        }
    }

    useEffect(() => {
        fetchingPointTable();
    }, [])

    return (
        <div>
            <h2>Series id = {seriesId}</h2>

            {pointTable.map((group, i) => (
                <div key={i}>
                    <h3>{group.groupName}</h3>
                    <ul>
                        {group.pointsTableInfo.map((team, k) => (
                            <li key={k}>
                                {team.teamName} - Matches : {team.matchesPlayed},
                                Matches Won - {team.matchesWon} ,
                                Matches Loss - {team.matchesLost},
                                Points: {team.points},
                                NRR: {team.nrr},

                                form - {team.form}
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
    );
};

export default PointTable;
