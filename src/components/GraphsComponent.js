import { React, useEffect, useRef } from 'react';
import data from '../data/AttackData.json';
import Chart from 'chart.js/auto';
import { Bar } from 'react-chartjs-2';

function BarGraph(props) {
    // props will be used to select specific industries based on what's checked & the date range
    // for now the industries are hard-coded

    const options = {
        responsive: true,
        plugins: {
            legend: {
                position: 'top',
            },
            title: {
                display: true,
                text: 'Industries Affected by Cyberattacks',
            },
        },
    };

    const labels = [
        'Public Administration',
        'Health Care and Social',
        'Information',
        'Educational',
        'Finance & Insurance',
        'Professional, Scientific, and Technical Services',
        'Other Services',
        'Manufacturing',
        'Transportation and Warehousing',
        'Retail Trade',
        'Arts, Entertainment, and Recreation',
        'Other',
    ];

    const publicAdministrationData = data.filter((e) => e.industry === 'Public Administration');
    const healthCareAndSocialData = data.filter((e) => e.industry === 'Health Care and Social Assistance');
    const informationData = data.filter((e) => e.industry === 'Information');
    const educationalData = data.filter((e) => e.industry === 'Educational Services');
    const financeAndInsuranceData = data.filter((e) => e.industry === 'Finance and Insurance');
    const professionalScientificTechnicalServicesData = data.filter((e) => e.industry === 'Professional, Scientific, and Technical Services');
    const otherServicesData = data.filter((e) => e.industry === 'Other Services (except Public Administration)');
    const manufacturingData = data.filter((e) => e.industry === 'Manufacturing');
    const transportationWarehousingData = data.filter((e) => e.industry === 'Transportation and Warehousing');
    const retailTradeData = data.filter((e) => e.industry === 'Retail Trade');
    const artsEntertainmentRecreationData = data.filter((e) => e.industry === 'Arts, Entertainment, and Recreation');
    const otherData = data.filter((e) => e.industry === 'Undetermined');

    const dataSet = {
        labels,
        datasets: [
            {
                label: 'Temp Text',
                data: [
                    publicAdministrationData.length, 
                    healthCareAndSocialData.length, 
                    informationData.length, 
                    educationalData.length, 
                    financeAndInsuranceData.length, 
                    professionalScientificTechnicalServicesData.length, 
                    otherServicesData.length, 
                    manufacturingData.length, 
                    transportationWarehousingData.length, 
                    retailTradeData.length,
                    artsEntertainmentRecreationData.length,
                    otherData.length,
                ],
                backgroundColor: 'rgba(28, 191, 255, 0.8)',
            },
        ],
    }

    return (
        <Bar options={options} data={dataSet} />
    );
}

export function GraphsComponent(props) {
    if (props.graphType === 'bar') {
        return BarGraph();    
    }
}