import React from 'react';

const Status = () => {
    return (
        <div>
            <div className={`w-80 mt-4`}>
                <div className="">
                    <h3 className='text-xl'>Task Stats</h3>
                    <span>
                        <p className='text-gray-300'>Select a ticket to add to Task Status</p>
                    </span>
                </div>
                <div className="mt-4">
                    <h3 className='text-xl'>Resolved Stats</h3>
                    <span>
                        <p className='text-gray-300'>No resolved tasks yet.</p>
                    </span>

                </div>
            </div>

        </div>
    );
};

export default Status;