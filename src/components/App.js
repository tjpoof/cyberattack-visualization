import React from 'react';
import { Route, Routes } from 'react-router-dom';
import { HomePage } from './HomePage.js';
import { AboutUs } from './AboutUs.js';
import { NavTab } from '../NavTabs.jsx';


export function App(props) {
    console.log(props.data)
    return (
        <Routes>
            <Route path="/" element={<AboutUs />} />
            <Route path="home" element={<HomePage />} >
            <Route path="graphs" element={<NavTab activeTab="nav-graphs"/>} />
                <Route path="heatmap" element={<NavTab activeTab="nav-heatmap"/>} />
                <Route path="rawdata" element={<NavTab activeTab="nav-raw-data"/>} />
            </Route>
            <Route path="*" element={<AboutUs />}/>

        </Routes>
    )
}

export default App;