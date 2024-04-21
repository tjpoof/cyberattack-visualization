import { React, createElement } from 'react';
import Dropdown from 'react-bootstrap/Dropdown';
import DropdownButton from 'react-bootstrap/DropdownButton';
import { useState } from 'react';
import { TableComponent } from './TableComponent';
import { GraphsComponent } from './GraphsComponent';
import { HeatMapComponent } from './HeatMapComponent';
import { addToStack } from './HeaderNav';

export const MiddleView = () => {
    const [activeTab, setActiveTab] = useState('nav-graphs');
    const [activeGraph, setActiveGraph] = useState('line');
    const [graphLabel, setGraphLabel] = useState('Line');
    const [checkedState, setCheckedState] = useState(
        new Array(12).fill(true)
    );
    const [reportLabel, setReportLabel] = useState('Generate Report');

    const handleOnChange = (checkboxId) => {
        const updatedCheckedState = checkedState.map((item, index) =>
            index === checkboxId ? !item : item
        );
        setCheckedState(updatedCheckedState);
    };

    const handleTabClick = (tabId) => {
        setActiveTab(tabId);
    };

    const handleGraphTypeChange = (graphType, label) => {
        setActiveGraph(graphType);
        setGraphLabel(label);
    };

    const handleGenerateReport = () => {
        // maybe bring user to a new page(?) and show all graphs in a print-ready format

        const newReport = (checkedState) => {
            const today = new Date();
            const dateString = today.toLocaleString();

            return createElement(
                'button',
                {
                    className: "btn btn-secondary", 
                    onClick: () => setCheckedState(checkedState)
                },
                
                `Generated Report: ${dateString}`
            )
        };
        addToStack(newReport(checkedState));


        setReportLabel('Report Saved!');
        setTimeout(() => {
            setReportLabel('Generate Report');
        }, 1500);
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

                    </div>
                </nav>

                <div className="tab-content" id="nav-tabContent">
                    <div className={`tab-pane fade ${activeTab === 'nav-graphs' ? 'show active' : ''}`} id="nav-graphs" role="tabpanel">
                        <div className="tab-pane fade show active p-3 upper-pane" id="graph-settings">

                            <DropdownButton
                                id="dropdown-button-dark-example2"
                                variant="secondary"
                                title={graphLabel}
                                className="mt-2"
                                data-bs-theme="dark"
                            >
                                <Dropdown.Item onClick={() => handleGraphTypeChange('line', 'Line')}>Line</Dropdown.Item>
                                <Dropdown.Item onClick={() => handleGraphTypeChange('bar', 'Bar')}>Bar</Dropdown.Item>
                                <Dropdown.Item onClick={() => handleGraphTypeChange('pie', 'Pie')}>Pie</Dropdown.Item>
                            </DropdownButton>

                            <GraphsComponent
                                graphType={activeGraph}
                                checkedState={checkedState}
                            />

                            <div className="tab-pane fade show active p-3 lower-pane" id="graph-settings">
                                <div className="form-range-grouping">
                                    <div className="form-group">
                                        <h3> Industries: </h3>
                                        <div className="first-6-forms">
                                            <div className="form-check">
                                                <input className="form-check-input" type="checkbox" value="" id="publicAdministrationCheck" checked={checkedState[0]} onChange={() => handleOnChange(0)} />
                                                <label className="form-check-label" htmlFor="PublicAdministrationCheck">
                                                    Public Administration
                                                </label>
                                            </div>
                                            <div className="form-check">
                                                <input className="form-check-input" type="checkbox" value="" id="healthCareAndSocialCheck" checked={checkedState[1]} onChange={() => handleOnChange(1)} />
                                                <label className="form-check-label" htmlFor="healthCareAndSocialCheck">
                                                    Health Care and Social
                                                </label>
                                            </div>
                                            <div className="form-check">
                                                <input className="form-check-input" type="checkbox" value="" id="informationCheck" checked={checkedState[2]} onChange={() => handleOnChange(2)} />
                                                <label className="form-check-label" htmlFor="informationCheck">
                                                    Information
                                                </label>
                                            </div>
                                            <div className="form-check clearfix">
                                                <input className="form-check-input" type="checkbox" value="" id="educationalCheck" checked={checkedState[3]} onChange={() => handleOnChange(3)} />
                                                <label className="form-check-label" htmlFor="EducationalCheck">
                                                    Educational
                                                </label>
                                            </div>
                                            <div className="form-check">
                                                <input className="form-check-input" type="checkbox" value="" id="financeAndInsuranceCheck" checked={checkedState[4]} onChange={() => handleOnChange(4)} />
                                                <label className="form-check-label" htmlFor="FinanceAndInsuranceCheck">
                                                    Finance & Insurance
                                                </label>
                                            </div>
                                            <div className="form-check">
                                                <input className="form-check-input" type="checkbox" value="" id="professionalScientificTechCheck" checked={checkedState[5]} onChange={() => handleOnChange(5)} />
                                                <label className="form-check-label" htmlFor="ProfessionalScientificTechCheck">
                                                    Professional, Scientific, and Technical Services
                                                </label>
                                            </div>
                                        </div>
                                        <div className="last-6-forms">
                                            <div className="form-check">
                                                <input className="form-check-input" type="checkbox" value="" id="otherServicesCheck" checked={checkedState[6]} onChange={() => handleOnChange(6)} />
                                                <label className="form-check-label" htmlFor="OtherServicesCheck">
                                                    Other Services (except Public Administration)
                                                </label>
                                            </div>
                                            <div className="form-check">
                                                <input className="form-check-input" type="checkbox" value="" id="manufacturingCheck" checked={checkedState[7]} onChange={() => handleOnChange(7)} />
                                                <label className="form-check-label" htmlFor="ManufacturingCheck">
                                                    Manufacturing
                                                </label>
                                            </div>
                                            <div className="form-check clearfix">
                                                <input className="form-check-input" type="checkbox" value="" id="transportationAndWarehousingCheck" checked={checkedState[8]} onChange={() => handleOnChange(8)} />
                                                <label className="form-check-label" htmlFor="TransportationAndWarehousingCheck">
                                                    Transportation and Warehousing
                                                </label>
                                            </div>
                                            <div className="form-check clearfix">
                                                <input className="form-check-input" type="checkbox" value="" id="retailTradeCheck" checked={checkedState[9]} onChange={() => handleOnChange(9)} />
                                                <label className="form-check-label" htmlFor="RetailTradeCheck">
                                                    Retail Trade
                                                </label>
                                            </div>
                                            <div className="form-check">
                                                <input className="form-check-input" type="checkbox" value="" id="artsEntertainmentRecreationCheck" checked={checkedState[10]} onChange={() => handleOnChange(10)} />
                                                <label className="form-check-label" htmlFor="ArtsEntertainmentRecreationCheck">
                                                    Arts, Entertainment, and Recreation
                                                </label>
                                            </div>
                                            <div className="form-check">
                                                <input className="form-check-input" type="checkbox" value="" id="otherCheck" checked={checkedState[11]} onChange={() => handleOnChange(11)} />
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

                                {/* report button */}
                                <div className="button-group">
                                    <button 
                                        className="report-btn btn btn-success" 
                                        id="generate-report" 
                                        aria-labelledby="generate-report"
                                        onClick={handleGenerateReport}
                                            >{reportLabel}
                                    </button>
                                    <button 
                                        className="reset-btn btn btn-success" 
                                        id="reset-selection" 
                                        aria-labelledby="generate-report"
                                        onClick={handleGenerateReport}
                                            >{reportLabel}
                                    </button>
                                </div>
                            </div>

                        </div>
                    </div>

                    <div className={`tab-pane fade ${activeTab === 'nav-heatmap' ? 'show active' : ''}`} id="nav-heatmap" role="tabpanel">
                        <h2>World Wide Heatmap</h2>

                       <HeatMapComponent/>
                    </div>

                    <div className={`tab-pane fade ${activeTab === 'nav-raw-data' ? 'show active' : ''}`} id="nav-raw-data" role="tabpanel">
                        <h2>Full Attacks List</h2>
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