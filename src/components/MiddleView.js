import React from 'react';
import { useState } from 'react';
import { useTable } from "react-table";
import { TableComponent } from './TableComponent';


export const MiddleView = () => {
    const [activeTab, setActiveTab] = useState('nav-graphs');

    const handleTabClick = (tabId) => {
        setActiveTab(tabId);
    };

    return (
        <div className="middle-view">
            <div className="container col-md-7 offset-md-3 middle-content">
                <nav>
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

                        <button
                            className={`nav-link ${activeTab === 'arty' ? 'active' : ''}`}
                            onClick={() => handleTabClick('arty')}
                            id="nav-contact-tab"
                            data-bs-toggle="tab"
                            data-bs-target="#arty"
                            type="button"
                            role="tab"
                            aria-controls="nav-report-tab"
                            aria-selected={activeTab === 'arty' ? 'true' : 'false'}
                        >
                            &#128007;
                        </button>
                    </div>
                </nav>

                <div className="tab-content" id="nav-tabContent">
                    <div className={`tab-pane fade ${activeTab === 'nav-graphs' ? 'show active' : ''}`} id="nav-graphs" role="tabpanel">
                        <div className="tab-pane fade show active p-3 upper-pane" id="graph-settings">
                            <img className="data-graph" alt="Cybersecurity attack linegraph" />
                            <div className="tab-pane fade show active p-3 lower-pane" id="graph-settings">
                                <div className="form-range-grouping">
                                    <div className="form-group">
                                        <h3> Industries: </h3>
                                        <div className="first-6-forms">
                                            <div className="form-check">
                                                <input className="form-check-input" type="checkbox" value="" id="PublicAdministrationCheck" />
                                                <label className="form-check-label" htmlFor="PublicAdministrationCheck">
                                                    Public Administration
                                                </label>
                                            </div>
                                            <div className="form-check">
                                                <input className="form-check-input" type="checkbox" value="" id="healthCareAndSocialCheck" />
                                                <label className="form-check-label" htmlFor="healthCareAndSocialCheck">
                                                    Health Care and Social
                                                </label>
                                            </div>
                                            <div className="form-check">
                                                <input className="form-check-input" type="checkbox" value="" id="informationCheck" />
                                                <label className="form-check-label" htmlFor="informationCheck">
                                                    Information
                                                </label>
                                            </div>
                                            <div className="form-check clearfix">
                                                <input className="form-check-input" type="checkbox" value="" id="EducationalCheck" />
                                                <label className="form-check-label" htmlFor="EducationalCheck">
                                                    Educational
                                                </label>
                                            </div>
                                            <div className="form-check">
                                                <input className="form-check-input" type="checkbox" value="" id="FinanceAndInsuranceCheck" />
                                                <label className="form-check-label" htmlFor="FinanceAndInsuranceCheck">
                                                    Finance & Insurance
                                                </label>
                                            </div>
                                            <div className="form-check">
                                                <input className="form-check-input" type="checkbox" value="" id="ProfessionalScientificTechCheck" />
                                                <label className="form-check-label" htmlFor="ProfessionalScientificTechCheck">
                                                    Professional, Scientific, and Technical Services
                                                </label>
                                            </div>
                                        </div>
                                        <div className="last-6-forms">
                                            <div className="form-check">
                                                <input className="form-check-input" type="checkbox" value="" id="OtherServicesCheck" />
                                                <label className="form-check-label" htmlFor="OtherServicesCheck">
                                                    Other Services (except Public Administration)
                                                </label>
                                            </div>
                                            <div className="form-check">
                                                <input className="form-check-input" type="checkbox" value="" id="ManufacturingCheck" />
                                                <label className="form-check-label" htmlFor="ManufacturingCheck">
                                                    Manufacturing
                                                </label>
                                            </div>
                                            <div className="form-check clearfix">
                                                <input className="form-check-input" type="checkbox" value="" id="TransportationAndWarehousingCheck" />
                                                <label className="form-check-label" htmlFor="TransportationAndWarehousingCheck">
                                                    Transportation and Warehousing
                                                </label>
                                            </div>
                                            <div className="form-check clearfix">
                                                <input className="form-check-input" type="checkbox" value="" id="RetailTradeCheck" />
                                                <label className="form-check-label" htmlFor="RetailTradeCheck">
                                                    Retail Trade
                                                </label>
                                            </div>
                                            <div className="form-check">
                                                <input className="form-check-input" type="checkbox" value="" id="ArtsEntertainmentRecreationCheck" />
                                                <label className="form-check-label" htmlFor="ArtsEntertainmentRecreationCheck">
                                                    Arts, Entertainment, and Recreation
                                                </label>
                                            </div>
                                            <div className="form-check">
                                                <input className="form-check-input" type="checkbox" value="" id="OtherCheck" />
                                                <label className="form-check-label" htmlFor="OtherCheck">
                                                    Other
                                                </label>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="range-group">
                                        <div className="end-range">
                                            <label htmlFor="end-range" id="date-label">Start Date Range:</label>
                                            <input type="text" className="form-control" id="end-range" />
                                        </div>
                                        <div className="start-range">
                                            <label htmlFor="start-range" id="date-label">End Date Range:</label>
                                            <input type="text" className="form-control" id="start-range" />
                                        </div>
                                    </div>
                                </div>

                                {/* report button moving? */}
                                <div className="button-group">
                                    <button className="report-btn btn btn-success" id="generate-report" aria-labelledby="generate-report">Generate Report</button>
                                </div>
                            </div>

                        </div>
                    </div>

                    <div className={`tab-pane fade ${activeTab === 'nav-heatmap' ? 'show active' : ''}`} id="nav-heatmap" role="tabpanel">
                        <h2>World Wide Heatmap</h2>
                        <img className="heat-map" alt="Cybersecurity attack linegraph" />
                    </div>

                    <div className={`tab-pane fade ${activeTab === 'nav-raw-data' ? 'show active' : ''}`} id="nav-raw-data" role="tabpanel">
                        <h2>Full Attacks List</h2>
                        {/* <img className="grid-image" alt="table of cyberattacks" /> */}
                        <div className="tab-pane fade show active p-3 lower-pane" id="graph-settings">
                        <TableComponent />
                        </div>
                        
                        
                    </div>

                    <div className={`tab-pane fade ${activeTab === 'arty' ? 'show active' : ''}`} id="arty" role="tabpanel">
                    <img className="arty" alt="Cybersecurity attack linegraph" />
                    </div>
                </div>
            </div>
        </div>
    );
}