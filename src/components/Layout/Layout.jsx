import React from 'react'
import Navbar from './../Navbar/Navbar';
import { Outlet } from 'react-router-dom';

export default function Layout() {
    return <>
        <Navbar></Navbar>
        <div className="container mx-auto">
            <Outlet></Outlet>
        </div>
    </>
}
