import React from 'react';
import dotImg from './Ellipse 22.png'
import dotImg2 from './Ellipse 23.png'
import dateImg from './ri_calendar-line.png'
import './Ticket.css'
const Ticket = ({ info, handleProgressClick }) => {

    return (
        <section onClick={() => handleProgressClick(info)}>
            <div id={info.id} className={`bg-white shadow-xl p-4 h-auto mt-1 rounded-2xl`}>
                <div className={`flex justify-between w-auto`}>
                    <h4 className='font-bold'>{info.title}</h4>
                    {info.status === "Open" ? <p className={`px-3 py-1 bg-green-300 flex rounded-full`} >
                        <img className={`w-4 h-4 mt-1 mr-1 `} src={dotImg} alt="" /> {info.status}</p> :
                        <p className={`px-3 py-1 bg-yellow-300 flex rounded-full`} ><img className={`w-4 h-4 mt-1 mr-1 `} src={dotImg2} alt="" /> {info.status}</p>}

                </div>
                <div className='w-auto'>
                    <p className='color'>{info.description}</p>
                </div>
                <div className={`flex justify-between mt-4 w-auto color`}>
                    <p>#{info.id}</p>
                    {info.priority === "HIGH PRIORITY" && <p className={`text-red-400 `}>{info.priority}</p> ||
                        info.priority === "MEDIUM PRIORITY" && <p className={`text-yellow-300 `}>{info.priority}</p> ||
                        info.priority === "LOW PRIORITY" && <p className={`text-green-300 `}>{info.priority}</p>}

                    <p>{info.customer}</p>
                    <p className={`flex p-1`}><img src={dateImg} alt="" /> {info.createdAt}</p>
                </div>
            </div>

        </section>
    );
};

export default Ticket;