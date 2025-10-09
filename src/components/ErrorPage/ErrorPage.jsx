import React from 'react';
import Header from '../Header/Header';
import Footer from '../Footer/Footer';
import errImg from '../../assets/error-404.png'

const ErrorPage = () => {
    return (
        <div className='flex flex-col min-h-screen'>
            <Header></Header>
            <div className='flex-1 flex items-center justify-center '>
                <img className='h-1/2' src={errImg} alt="" />
            </div>
            <Footer>
            </Footer>
        </div>
    );
};

export default ErrorPage;