import React from 'react';
import { toast } from 'react-toastify';

const Status = ({ countP, countR, setCountR, handleResolvedClick }) => {
    const removeTask = (data) => {
        toast("Remove from the ticket list...")
        const newR = [...countR, data];
        setCountR(newR)
        handleResolvedClick(data)
        // const remove = document.getElementById(data.id)
        // console.log(remove);
    }
    const handleRemoveClick = (dataR) => {
        toast("Complete and remove the Resolved list...")
        const prog = countP.filter(info => info !== dataR);
        setCountR(prog)

    }
    return (
        <div>
            <div className={`w-80`}>
                <div className="mt-4 ml-5 bg-white">
                    <h3 className='text-xl'>Task Stats</h3>
                    {countP.length === 0 ? <p className='text-gray-300'>Select a ticket to add to Task Status</p> :
                        <div>
                            {countP.map(data =>
                                <div key={data.id} className='bg-white shadow-xl p-4 h-auto mt-1 ml-1 rounded-2xl'>
                                    <h4 className='font-bold'>{data.title}</h4>
                                    <button
                                        onClick={() => removeTask(data)}
                                        className='bg-green-500 w-full rounded-4xl p-2'>
                                        Completed
                                    </button>
                                </div>
                            )}

                        </div>
                    }

                </div>
                <div className="mt-10 ml-5 bg-white">
                    <h3 className='text-xl'>Resolved Stats</h3>
                    {countR.length === 0 ? <p className='text-gray-300'>Select a ticket to add to Task Status</p> :
                        <div>
                            {countR.map(data =>

                                <div key={data.id} className='bg-green-500 shadow-xl p-4 h-auto mt-1 ml-1 rounded-2xl'>
                                    <h4 className='font-bold'>{data.title}</h4>
                                    <div className='flex justify-between'>
                                        <h4 className='font-bold'>Complete</h4>
                                        <p className='font-bold bg-yellow-400' onClick={() => handleRemoveClick(data)}>Done</p>

                                    </div>
                                </div>
                            )}
                        </div>
                    }

                </div>

            </div>
        </div>
    );
};

export default Status;