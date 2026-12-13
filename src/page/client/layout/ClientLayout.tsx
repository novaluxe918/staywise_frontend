import React from 'react';
import Header from '../../../components/client/Header';
import { Outlet } from 'react-router-dom';
import ChatBox from '../chatbox/ChatBox';

function ClientLayout() {
    return (
        <div className='min-h-screen'>
            <Header />

            <main>
                <Outlet />
            </main>

            <ChatBox />
        </div>
    );
}

export default ClientLayout;