import { React, createElement } from 'react';
import Dropdown from 'react-bootstrap/Dropdown';
import DropdownButton from 'react-bootstrap/DropdownButton';
import { useState } from 'react';
import { TableComponent } from './TableComponent';
import { FormGroup } from './TabComponent.jsx';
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
                                    <FormGroup checkedState = { checkedState } setCheckedState = {setCheckedState} handleOnChange = { handleOnChange }/>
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

                        <HeatMapComponent />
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