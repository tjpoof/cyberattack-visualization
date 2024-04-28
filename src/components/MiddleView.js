import { React, createElement } from 'react';
import Dropdown from 'react-bootstrap/Dropdown';
import DropdownButton from 'react-bootstrap/DropdownButton';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import GeoChart from "./GeoChart.jsx";
import data from "../data/GeoChart.world.geo.json";
import attackData from "../data/AttackData.json";
import { useState } from 'react';
import { TableComponent } from './TableComponent';
import { FormGroup } from './TabComponent.jsx';
import { GraphsComponent } from './GraphsComponent';
import { addToStack } from './HeaderNav';
import { NavTab } from './NavTabs.jsx'

export const MiddleView = () => {
    const [activeTab, setActiveTab] = useState('nav-graphs');
    const [activeGraph, setActiveGraph] = useState('line');
    const [graphLabel, setGraphLabel] = useState('Line');
    const [checkedState, setCheckedState] = useState(
        new Array(12).fill(true)
    );
    const [reportLabel, setReportLabel] = useState('Generate Report');
    const [startDate, setStartDate] = useState(new Date('January 1, 2014'));
    const [endDate, setEndDate] = useState(new Date('December 31, 2022'));
    const [property, setProperty] = useState("pop_est");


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

        const newReport = (checkedState, startDate, endDate) => {
            const today = new Date();
            const dateString = today.toLocaleString();

            return createElement(
                'button',
                {
                    className: "btn btn-secondary",
                    onClick: () => {
                        setCheckedState(checkedState);
                        setStartDate(startDate);
                        setEndDate(endDate);
                    }
                },

                `Generated Report: ${dateString}`
            )
        };
        addToStack(newReport(checkedState, startDate, endDate));


        setReportLabel('Report Saved!');
        setTimeout(() => {
            setReportLabel('Generate Report');
        }, 1500);
    };

    const handleReset = () => {
        setCheckedState(new Array(12).fill(false));
        setStartDate(new Date('January 1, 2014'));
        setEndDate(new Date('December 31, 2022'));
    };

    const handleSelectAll = () => {
        setCheckedState(new Array(12).fill(true));
    };

    return (
        <div className="middle-view">
            <div className="container col-md-7 offset-md-3 middle-content">
                <NavTab handleTabClick={handleTabClick} activeTab={activeTab} />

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
                                startDate={startDate}
                                endDate={endDate}
                            />

                            <div className="tab-pane fade show active p-3 lower-pane" id="graph-settings">
                                <div className="form-range-grouping">
                                    <FormGroup checkedState={checkedState} setCheckedState={setCheckedState} handleOnChange={handleOnChange} />
                                    <div className="range-group">
                                        <div className="end-range">
                                            <label htmlFor="end-range" id="date-label">Start Date Range:</label>
                                            <DatePicker
                                                selected={startDate}
                                                onChange={(date) => setStartDate(date)}
                                                dateFormat="MM/yyyy"
                                                showMonthYearPicker
                                                className="form-control"
                                                id="start-range"
                                            />
                                            

                                        </div>
                                        <div className="start-range">
                                            <label htmlFor="start-range" id="date-label">End Date Range:</label>
                                            <DatePicker
                                                selected={endDate}
                                                onChange={(date) => setEndDate(date)}
                                                dateFormat="MM/yyyy"
                                                showMonthYearPicker
                                                className="form-control"
                                                id="start-range"
                                            />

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
                                        onClick={handleReset}
                                    >Reset
                                    </button>
                                    <button
                                        className="select-all-btn btn btn-success"
                                        id="select-all"
                                        onClick={handleSelectAll}
                                    >Select All
                                    </button>
                                </div>
                            </div>

                        </div>
                    </div>

                    <div className={`tab-pane fade ${activeTab === 'nav-heatmap' ? 'show active' : ''}`} id="nav-heatmap" role="tabpanel">
                        <h2>World Wide Heatmap</h2>

                        <GeoChart data={data} property={property} attackData={attackData}/>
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