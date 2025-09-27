import React, { use, useEffect } from 'react';
import Ticket from './Ticket/Ticket';
import Status from './TicketStatus/Status';
import { toast } from 'react-toastify';

const TicketLoad = ({ ticket, countP, setCountP, countR, setRemoveTicketData, removeTicketData, setCountR, setAvailableTicket, availableTicket }) => {
    const data = use(ticket);
    const handleProgressClick = (dataP) => {
        if (!(countP.find(info => info.id === dataP.id))) {
            toast("Adding at task.....")
            const newP = [...countP, dataP];
            setCountP(newP)
        }
        else {
            toast("Already add at task.....")
        }
    }
    // let removeTicketData;
    const handleResolvedClick = (dataR) => {
        const prog = countP.filter(info => info !== dataR);
        setCountP(prog);
        // removeTicketData = dataR;
        setRemoveTicketData(dataR);

        // console.log(dataR)
        // data = data.filter(newData => newData.id !== dataR.id);
        // console.log(data);
    }
    // console.log(removeTicketData);
    useEffect(() => {
        if (availableTicket.length === 0) {
            setAvailableTicket(data);
        }
    }, [data, availableTicket.length, setAvailableTicket]);
    useEffect(() => {
        if (removeTicketData.id) {
            setAvailableTicket(data =>
                data.filter(ticket => ticket.id !== removeTicketData.id)
            );
        }
    }, [removeTicketData, setAvailableTicket]);
    console.log(availableTicket);

    return (
        <div className=' p-8'>
            <h2 className='text-2xl'>Customer Tickets</h2>
            <div className={`flex-1 gap-y-4 text-center md:flex`}>
                <div className={`flex-1 gap-6 md:grid grid-cols-2`}>
                    {availableTicket.map(info =>
                        <Ticket key={info.id} handleProgressClick={handleProgressClick} info={info}></Ticket>
                    )}
                </div>

                <div>
                    <Status countP={countP} setCountP={setCountP} countR={countR} setCountR={setCountR} handleResolvedClick={handleResolvedClick}></Status>
                </div>

            </div>
        </div>
    );
};

export default TicketLoad;