import React from 'react';
import Header from '../Header/Header';
import Footer from '../Footer/Footer';
import noAppImg from '../../assets/App-Error.png'
import { Link } from 'react-router';

const NoAppFound = () => {
    return (
        <div className='flex flex-col min-h-screen'>
            <div className='flex-1 flex flex-col items-center justify-center '>
                <img className='h-1/2' src={noAppImg} alt="" />
                <div className='my-5 space-y-3 text-center'>
                    <h1 className='text-2xl font-bold text-[#001931]'>OPPS!! APP NOT FOUND</h1>
                    <p className='text-[#627382]'>The App you are requesting is not found on our system.  please try another apps</p>
                    <button className="btn"><Link to={'/apps'}>Go Back</Link></button>
                </div>
            </div>
            
        </div>
    );
};

export default NoAppFound;