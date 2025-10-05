import React, { useState } from 'react'

const InPageNavigation = ({ teams, children }) => {
    console.log(teams);

    let [index, setIndex] = useState(0);

    return (
        <div>
            {teams.map((data, i) => (
                <div key={i}>
                    <button className='flex border border-red-400' onClick={() => setIndex(i)}>{data}</button>
                </div>
            ))}

            {children[index]}
        </div>


    )
}

export default InPageNavigation

