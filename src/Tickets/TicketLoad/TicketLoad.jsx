import React, { use } from 'react';
import Ticket from './Ticket/Ticket';
import Status from './TicketStatus/Status';

const TicketLoad = ({ ticket }) => {
    const data = use(ticket);
    return (
        <div className=' p-8'>
            <h2 className='text-2xl'>Customer Tickets</h2>
            <div className={`flex-1 gap-y-4 text-center md:flex`}>
                <div className={`flex-1 gap-6 md:grid grid-cols-2`}>
                    {data.map(info =>
                        <Ticket info={info}></Ticket>
                    )}
                </div>

                <div>
                    <Status></Status>
                </div>

            </div>
        </div>
    );
};

export default TicketLoad;