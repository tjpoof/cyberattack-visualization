import React, { useMediaQuery, useState, useEffect } from 'react';
import { Route, Routes, Link } from 'react-router-dom';

export function NavTab({ handleTabClick, activeTab }) {
    return (
        <nav>
            <div className="nav nav-tabs" id="nav-tab" role="tablist">
                <Link to="graphs" style={{ textDecoration: 'none' }}>
                    <button
                        className={`nav-link ${activeTab === 'nav-graphs' ? 'active' : ''}`}
                        onClick={() => handleTabClick('nav-graphs')}
                        id="nav-home-tab"
                        data-bs-toggle="tab"
                        data-bs-target="#nav-graphs"
                        type="button"
                        role="tab"
                        aria-controls="nav-graphs"
                        aria-selected={activeTab === 'nav-graphs' ? 'true' : 'false'}
                    >

                        Graphs

                    </button>
                </Link>

                <Link to="heatmap" style={{ textDecoration: 'none' }}>
                    <button
                        className={`nav-link ${activeTab === 'nav-heatmap' ? 'active' : ''}`}
                        onClick={() => handleTabClick('nav-heatmap')}
                        id="nav-profile-tab"
                        data-bs-toggle="tab"
                        data-bs-target="#nav-heatmap"
                        type="button"
                        role="tab"
                        aria-controls="nav-heatmap"
                        aria-selected={activeTab === 'nav-heatmap' ? 'true' : 'false'}
                    >

                        Heatmap


                    </button>
                </Link>

                <Link to="rawdata" style={{ textDecoration: 'none' }}>
                    <button
                        className={`nav-link ${activeTab === 'nav-raw-data' ? 'active' : ''}`}
                        onClick={() => handleTabClick('nav-raw-data')}
                        id="nav-contact-tab"
                        data-bs-toggle="tab"
                        data-bs-target="#nav-raw-data"
                        type="button"
                        role="tab"
                        aria-controls="nav-raw-data"
                        aria-selected={activeTab === 'nav-raw-data' ? 'true' : 'false'}
                    >

                        Raw Data

                    </button>
                </Link>

            </div>
        </nav>
    );
}
