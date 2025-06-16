import React from 'react';
import { Outlet } from 'react-router';
import Navbar from '../components/adminComp/Navbar';
import Footer from '../components/adminComp/Footer';

const Roots = () => {
    return (
        <div className="min-h-screen flex flex-col bg-base-200 text-base-content">
            <header>
                <Navbar></Navbar>
            </header>
            <main className='flex-grow'>
                <Outlet></Outlet>
            </main>
            <footer>
                <Footer></Footer>
            </footer>
        </div>
    );
};

export default Roots;