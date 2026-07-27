import React from 'react';
import Navbar from '../Shared/Navbar';
import { Outlet } from 'react-router-dom';
import Footer from '../Shared/Footer';
import Upperbanner from '../Shared/Upperbanner';
import Marque from '../Shared/Marque';
import NewsTicker from '../Shared/NewsTicker';

const Root = () => {
    
    return (
        <div className='roboto relative'>
            {/* Background with opacity */}
            <div 
                style={{
                    position: 'fixed',
                    top: 0,
                    width: '100vw',
                    height: '100vh',
                    backgroundImage: 'url("https://i.ibb.co.com/23zS9QvQ/Pngtree-blue-black-abstract-technology-circuit-1311168.png")',
                    opacity: 0.4,
                    backgroundAttachment: 'fixed',
                    backgroundRepeat: 'no-repeat',
                    backgroundSize: 'cover',
                    zIndex: -1
                }}
            ></div>
            
            {/* Content */}
            <div style={{ position: 'relative', zIndex: 1 }}>
                <Upperbanner></Upperbanner>
                <NewsTicker></NewsTicker>
                <Navbar></Navbar>
                <Marque></Marque>
                <Outlet></Outlet>
                <Footer></Footer>
            </div>
        </div>
    );
};

export default Root;