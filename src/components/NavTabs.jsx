import React, { useMediaQuery, useState, useEffect } from 'react';

export function NavTab({ handleTabClick, activeTab }) {

    const [width, setWidth] = useState(window.innerWidth);

    useEffect(() => {
        const handleResize = () => {
            setWidth(window.innerWidth);
        };

        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    if (width > 505) {
        return (<nav>
            <div className="nav nav-tabs" id="nav-tab" role="tablist">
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

            </div>
        </nav>
        );
    } else {
        return (
            <div class="pos-f-t">
                <div class="collapse" id="navbarToggleExternalContent">
                    <div class="bg-dark p-4">
                        <h5 class="text-white h4">Collapsed content</h5>
                        <span class="text-muted">Toggleable via the navbar brand.</span>
                    </div>
                </div>
                <nav class="navbar navbar-dark bg-dark">
                    <button class="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarToggleExternalContent" aria-controls="navbarToggleExternalContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span class="navbar-toggler-icon"></span>
                    </button>
                </nav>
            </div>
        );
    }
}
