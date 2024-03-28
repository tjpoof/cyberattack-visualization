import React from 'react';
import { Route, Routes } from 'react-router-dom';
import { HomePage } from './HomePage.js';
import { AboutUs } from './AboutUs.js';


export function App(props) {
    return (
        <Routes>
            <Route path="/" element={<AboutUs />} />
            <Route path="/home" element={<HomePage />} />
        </Routes>
    )
}

export default App;