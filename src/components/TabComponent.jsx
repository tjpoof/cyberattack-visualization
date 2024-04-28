import { React, useEffect, useRef } from 'react';
import data from '../data/AttackData.json';
import * as Icon from 'react-bootstrap-icons';

export function FormGroup({ checkedState, setCheckedState, handleOnChange }) {


    return (
        <div className="form-group">
            <div className="industry-div">
                <h3> Industries   </h3>
                <div className="hover-help" >
                    <Icon.QuestionCircle className="help-icon" />
                    <div className="help-info">Select one of the industries below to see data on them in the select period.</div>
                </div>
            </div>
            <div className="checkBoxes">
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
        </div>
    );
}