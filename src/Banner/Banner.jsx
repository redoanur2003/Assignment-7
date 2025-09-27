import React, { useState } from 'react';
import './Banner.css'
import bgImg from '../assets/vector1.png'

const Banner = () => {
    const [countP, setCountP] = useState([]);
    const [countR, setCountR] = useState([]);
    return (
        <section className={`flex1 p-8 gap-12 md:flex justify-between w-full`}>
            <div className={`bg-1 rounded-xl w-auto mt-4 text-white md:w-3xl h-60 flex`}>
                <div className={`grid grid-cols-3`} >
                    <img className={`h-full max-w-full`} src={bgImg} alt="" />
                    <div className={`ml-15 content-center`}>
                        <h3>In-Progress</h3>
                        <h1 className={`ml-8`}>{countP.length}</h1>
                    </div>
                    <img className={`h-full max-w-full transform scale-x-[-1]`} src={bgImg} alt="" />
                </div>
            </div>

            <div className={`bg-2 rounded-xl w-auto mt-4 text-white md:w-3xl h-60 flex `}>
                <div className={`grid grid-cols-3`} >
                    <img className={`h-full max-w-full`} src={bgImg} alt="" />
                    <div className={`ml-15 content-center`}>
                        <h3>Resolved</h3>
                        <h1 className={`ml-8`}>{countR.length}</h1>
                    </div>
                    <img className={`h-full max-w-full transform scale-x-[-1]`} src={bgImg} alt="" />
                </div>
            </div>
        </section>
    );
}

export default Banner;