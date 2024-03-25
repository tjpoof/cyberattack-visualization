import React from 'react';

export const MiddleView = () => {
    return (
        <div className="middle-view">
            <div className="container col-md-7 offset-md-3">
                <nav>
                    <div className="nav nav-tabs" id="nav-tab" role="tablist">
                        <button className="nav-link active" id="nav-home-tab" data-bs-toggle="tab" data-bs-target="#nav-graphs"
                            type="button" role="tab" aria-controls="nav-graphs" aria-selected="true">Graphs</button>

                        <button className="nav-link" id="nav-profile-tab" data-bs-toggle="tab" data-bs-target="#nav-heatmap"
                            type="button" role="tab" aria-controls="nav-heatmap" aria-selected="false">Heatmap</button>

                        <button className="nav-link" id="nav-contact-tab" data-bs-toggle="tab" data-bs-target="#nav-raw-data"
                            type="button" role="tab" aria-controls="nav-raw-data" aria-selected="false">Raw Data</button>

                        <button className="nav-link" id="nav-contact-tab" data-bs-toggle="tab" data-bs-target="#arty"
                            type="button" role="tab" aria-controls="nav-report-tab" aria-selected="false">&#128007</button>
                    </div>
                </nav>

                <div className="tab-content" id="nav-tabContent">
                    <div className="tab-pane fade show active p-3" id="nav-graphs" role="tabpanel">
                        <img className="data-graph" alt="Cybersecurity attack linegraph"/>
                            <div className="tab-pane fade show active p-3 lower-pane" id="graph-settings">
                                <div className="form-range-grouping">
                                    <div className="form-group">
                                        <h3> Industries: </h3>
                                        <div className="first-6-forms">
                                            <div className="form-check">
                                                <input className="form-check-input" type="checkbox" value="" id="PublicAdministrationCheck"/>
                                                    <label className="form-check-label" for="PublicAdministrationCheck">
                                                        Public Administration
                                                    </label>
                                            </div>
                                            <div className="form-check">
                                                <input className="form-check-input" type="checkbox" value="" id="healthCareAndSocialCheck"/>
                                                    <label className="form-check-label" for="healthCareAndSocialCheck">
                                                        Health Care and Social
                                                    </label>
                                            </div>
                                            <div className="form-check">
                                                <input className="form-check-input" type="checkbox" value="" id="informationCheck"/>
                                                    <label className="form-check-label" for="informationCheck">
                                                        Information
                                                    </label>
                                            </div>
                                            <div className="form-check clearfix">
                                                <input className="form-check-input" type="checkbox" value="" id="EducationalCheck"/>
                                                    <label className="form-check-label" for="EducationalCheck">
                                                        Educational
                                                    </label>
                                            </div>
                                            <div className="form-check">
                                                <input className="form-check-input" type="checkbox" value="" id="FinanceAndInsuranceCheck"/>
                                                    <label className="form-check-label" for="FinanceAndInsuranceCheck">
                                                        Finance & Insurance
                                                    </label>
                                            </div>
                                            <div className="form-check">
                                                <input className="form-check-input" type="checkbox" value="" id="ProfessionalScientificTechCheck"/>
                                                    <label className="form-check-label" for="ProfessionalScientificTechCheck">
                                                        Professional, Scientific, and Technical Services
                                                    </label>
                                            </div>
                                        </div>
                                        <div className="last-6-forms">
                                            <div className="form-check">
                                                <input className="form-check-input" type="checkbox" value="" id="OtherServicesCheck"/>
                                                    <label className="form-check-label" for="OtherServicesCheck">
                                                        Other Services (except Public Administration)
                                                    </label>
                                            </div>
                                            <div className="form-check">
                                                <input className="form-check-input" type="checkbox" value="" id="ManufacturingCheck"/>
                                                    <label className="form-check-label" for="ManufacturingCheck">
                                                        Manufacturing
                                                    </label>
                                            </div>
                                            <div className="form-check clearfix">
                                                <input className="form-check-input" type="checkbox" value="" id="TransportationAndWarehousingCheck"/>
                                                    <label className="form-check-label" for="TransportationAndWarehousingCheck">
                                                        Transportation and Warehousing
                                                    </label>
                                            </div>
                                            <div className="form-check clearfix">
                                                <input className="form-check-input" type="checkbox" value="" id="RetailTradeCheck"/>
                                                    <label className="form-check-label" for="RetailTradeCheck">
                                                        Retail Trade
                                                    </label>
                                            </div>
                                            <div className="form-check">
                                                <input className="form-check-input" type="checkbox" value="" id="ArtsEntertainmentRecreationCheck"/>
                                                    <label className="form-check-label" for="ArtsEntertainmentRecreationCheck">
                                                        Arts, Entertainment, and Recreation
                                                    </label>
                                            </div>
                                            <div className="form-check">
                                                <input className="form-check-input" type="checkbox" value="" id="OtherCheck"/>
                                                    <label className="form-check-label" for="OtherCheck">
                                                        Other
                                                    </label>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="range-group">
                                        <div className="end-range">
                                            <label for="end-range" id="date-label">Start Date Range:</label>
                                            <input type="text" className="form-control" id="end-range"/>
                                        </div>
                                        <div className="start-range">
                                            <label for="start-range" id="date-label">End Date Range:</label>
                                            <input type="text" className="form-control" id="start-range"/>
                                        </div>
                                    </div>
                                </div>

                                {/*<!-- report button moving? -->*/}
                                <div className="button-group">
                                    <button className="report-btn btn btn-success" id="generate-report"
                                        aria-labelledby="generate-report">Generate Report</button>
                                </div>
                            </div>
                    </div>

                    <div className="tab-pane fade p-3" id="nav-heatmap" role="navigation" aria-labelledby="nav-heatmap">
                        <h2>World Wide Heatmap</h2>
                        <div className="heatmap-image">
                            <img src="imgs/MAP.png" alt="Placeholder data visulizer"/>
                        </div>
                    </div>

                    <div className="tab-pane fade p-3" id="nav-raw-data" role="navigation" aria-labelledby="nav-raw-data">
                        <h2>Full Attacks List</h2>
                        <img className="grid-image" alt="table of cyberattacks"/>
                    </div>

                    <div className="tab-pane fade p-3" id="arty" role="tabpanel" aria-labelledby="nav-bunny-tab">
                        <img src="imgs/artystare.jpg" alt="bunny smiling at camera" className="arty"/>
                    </div>
                </div>
            </div>

            {/*<!-- JS -->*/}
            {/*<!-- bootstrap & popper js -->*/}
            <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.0.1/dist/js/bootstrap.bundle.min.js"
                integrity="sha384-gtEjrD/SeCtmISkJkNUaaKMoLD0//ElJ19smozuHV6z3Iehds+3Ulb9Bn9Plx0x4"
                crossorigin="anonymous"></script>
        </div>
    );
}