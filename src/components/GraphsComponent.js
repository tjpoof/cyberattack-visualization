import { React, useEffect, useRef } from 'react';
import data from '../data/AttackData.json';
import Chart from 'chart.js/auto';
import { Bar, Line, Pie } from 'react-chartjs-2';

const industries = [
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

const industriesJSON = [
    'Public Administration',
    'Health Care and Social Assistance',
    'Information',
    'Educational Services',
    'Finance and Insurance',
    'Professional, Scientific, and Technical Services',
    'Other Services (except Public Administration)',
    'Manufacturing',
    'Transportation and Warehousing',
    'Retail Trade',
    'Arts, Entertainment, and Recreation',
    'Undetermined',
];

const years = ['2014', '2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023'];

function LineGraph(checkedState) {
    let updatedData = data;
    for (let i = 0; i < 12; i++) {
        if (!checkedState[i]) {
            updatedData = updatedData.filter((e) => e.industry !== (industriesJSON[i]));
        }
    }
    console.log(updatedData);


    const options = {
        responsive: true,
        
        plugins: {
            legend: {
                position: 'top',
            },
            title: {
                display: true,
                text: 'Total Cyberattacks per Year',
            },
        },
    };

    const labels = ['2014', '2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023'];

    const data2014 = updatedData.filter((e) => e.evtDate.includes("2014"));
    const data2015 = updatedData.filter((e) => e.evtDate.includes("2015"));
    const data2016 = updatedData.filter((e) => e.evtDate.includes("2016"));
    const data2017 = updatedData.filter((e) => e.evtDate.includes("2017"));
    const data2018 = updatedData.filter((e) => e.evtDate.includes("2018"));
    const data2019 = updatedData.filter((e) => e.evtDate.includes("2019"));
    const data2020 = updatedData.filter((e) => e.evtDate.includes("2020"));
    const data2021 = updatedData.filter((e) => e.evtDate.includes("2021"));
    const data2022 = updatedData.filter((e) => e.evtDate.includes("2022"));
    const data2023 = updatedData.filter((e) => e.evtDate.includes("2023"));

    const dataSet = {
        labels,
        datasets: [
            {
                label: 'temp text',
                data: [
                    data2014.length,
                    data2015.length,
                    data2016.length,
                    data2017.length,
                    data2018.length,
                    data2019.length,
                    data2020.length,
                    data2021.length,
                    data2022.length,
                    data2023.length,
                ],
                borderColor: 'rgba(28, 191, 255, 0.8)',
                backgroundColor: 'rgba(28, 191, 255, 0.8)',
                tension: 0
            }
        ]
    } 
    return (
        <Line options={options} data={dataSet} />
    );
}
function BarGraph(checkedState) {
    // props will be used to select specific industries based on what's checked & the date range
    // for now the industries are hard-coded
    
    console.log(checkedState);
    
    let labels = [];
    let columnData = [];
    for (let i = 0; i < 12; i++) {
        if (checkedState[i]) {
            labels.push(industries[i]);
            columnData.push(data.filter((e) => e.industry === industriesJSON[i]))
        }
    }
    const columnDataNumbers = [];
    for (let i = 0; i < columnData.length; i++) {
        columnDataNumbers[i] = columnData[i].length;
    }
    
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

    const dataSet = {
        labels,
        datasets: [
            {
                label: 'Temp Text',
                data: columnDataNumbers,
                backgroundColor: 'rgba(28, 191, 255, 0.8)',
            },
        ],
    }

    return (
        <Bar options={options} data={dataSet} />
    );
}


function PieChart(checkedState) { // Step 2: Create a PieChart function
    let labels = [];
    let pieData = [];
    for (let i = 0; i < 12; i++) {
        if (checkedState[i]) {
            labels.push(industries[i]);
            pieData.push(data.filter((e) => e.industry === industriesJSON[i]).length);
        }
    }
    
    const options = {
        responsive: true,
        plugins: {
            legend: {
                position: 'top',
            },
            title: {
                display: true,
                text: 'Cyberattacks Distribution Across Industries',
            },
        },
    };
    
    const dataSet = {
        labels,
        datasets: [
            {
                label: 'Cyberattacks',
                data: pieData,
                backgroundColor: [
                    'rgba(255, 0, 0, 0.8)',    // Red
                    'rgba(255, 127, 0, 0.8)', // Orange
                    'rgba(255, 255, 0, 0.8)', // Yellow
                    'rgba(0, 255, 0, 0.8)',   // Green
                    'rgba(0, 0, 255, 0.8)',   // Blue
                    'rgba(75, 0, 130, 0.8)',  // Indigo
                    'rgba(148, 0, 211, 0.8)',  // Violet
                    'rgba(64, 224, 208, 0.8)',// Turquoise
                    'rgba(255, 105, 180, 0.8)',// Hot Pink

                    
                ],
            },
        ],
    };

    return (
        <Pie options={options} data={dataSet} />
    );
}

export function GraphsComponent(props) { 
    switch (props.graphType) {
        case 'bar':
            return BarGraph(props.checkedState);
        case 'line':
            return LineGraph(props.checkedState);
        case 'pie': 
            return PieChart(props.checkedState);
    }
}