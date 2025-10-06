import React, { useEffect, useRef, useState } from 'react'

const InPageNavigation = ({ teams, children }) => {
    console.log(teams);
    let tabLineRef = useRef();
    let BTNref = useRef();

    let [index, setIndex] = useState(0);
    function toggleBTN(btn, i) {
        let { offsetWidth, offsetLeft } = btn;
        tabLineRef.current.style.width = offsetWidth + "px";
        tabLineRef.current.style.left = offsetLeft + "px";
        setIndex(i)
    }

    useEffect(() => {
        toggleBTN(BTNref.current, 0)
    }, [])

    return (
        <div className='flex flex-col'>
            <div className='flex'>
                {teams.map((data, i) => (
                    <div key={i}>

                        <button
                            ref={i == 0 ? BTNref : null}
                            className={`ml-5 px-4 py-2 bg-gray-200  ${index === i ? "text-black" : "text-gray-500"}`}
                            onClick={(e) => toggleBTN(e.target, i)}
                        >
                            {data}
                        </button>

                    </div>
                ))}
            </div>
            <hr ref={tabLineRef} className='relative border-[1px] duration-300' />
            <div className='flex flex-col ml-5 mt-5 '>
                {children[index]}
            </div>
        </div>


    )
}

export default InPageNavigation;

