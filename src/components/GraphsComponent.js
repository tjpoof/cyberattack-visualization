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

//const years = ['2014', '2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022'];

function LineGraph(checkedState, startDate, endDate) {
    let filteredData = data.filter(e => {
        const [yearStr, monthStr] = e.evtDate.split(' ');
        const monthIndex = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].indexOf(monthStr);
        const evtDate = new Date(parseInt(yearStr, 10), monthIndex);
        return checkedState[industriesJSON.indexOf(e.industry)] && evtDate >= startDate && evtDate <= endDate;
    });

    
    let years = filteredData.map(item => item.evtDate.split(' ')[0]);
    years = [...new Set(years)].sort(); 

   
    const countsPerYear = years.map(year => {
        return filteredData.filter(item => item.evtDate.startsWith(year)).length;
    });

    const options = {
        responsive: true,
        plugins: {
            legend: { position: 'top' },
            title: { display: true, text: 'Total Cyberattacks per Year' },
        },
    };

    const dataSet = {
        labels: years, 
        datasets: [{
            label: 'Cyberattacks',
            data: countsPerYear, 
            borderColor: 'rgba(28, 191, 255, 0.8)',
            backgroundColor: 'rgba(28, 191, 255, 0.8)',
            tension: 0
        }]
    };

    return <Line options={options} data={dataSet} />;
}

function BarGraph(checkedState, startDate, endDate) {
    let filteredData = data.filter(e => {
        const [yearStr, monthStr] = e.evtDate.split(' ');
        const monthIndex = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].indexOf(monthStr);
        const evtDate = new Date(parseInt(yearStr, 10), monthIndex);
        return checkedState[industriesJSON.indexOf(e.industry)] && evtDate >= startDate && evtDate <= endDate;
    });

    let labels = industries.filter((_, index) => checkedState[index]);
    let dataCounts = labels.map(label => {
        return filteredData.filter(item => item.industry === industriesJSON[industries.indexOf(label)]).length;
    });

    const options = {
        responsive: true,
        plugins: {
            legend: { position: 'top' },
            title: { display: true, text: 'Industries Affected by Cyberattacks within Selected Date Range' },
        },
    };

    const backgroundColors = [
        'rgba(102, 153, 255, 1)',   // Light Blue
        'rgba(68, 102, 204, 1)',    // Steel Blue
        'rgba(51, 102, 255, 1)',    // Cornflower Blue
        'rgba(102, 102, 255, 1)',   // Periwinkle Blue
        'rgba(0, 204, 204, 1)',     // Cyan
        'rgba(102, 178, 255, 1)',   // Sky Blue
        'rgba(0, 153, 204, 1)',     // Azure
        'rgba(102, 102, 255, 1)',   // Indigo
        'rgba(102, 153, 204, 1)',   // Cerulean Blue
        'rgba(153, 204, 255, 1)',   // Baby Blue
        'rgba(0, 153, 255, 1)',     // Dodger Blue
        'rgba(204, 153, 255, 1)'    // Lavender Blue
    ];

    const dataSet = {
        labels, 
        datasets: [{
            label: 'Cyberattacks',
            data: dataCounts, 
            backgroundColor: backgroundColors.slice(0, labels.length),
        }],
    };

    return <Bar options={options} data={dataSet} />;
}




function PieChart(checkedState, startDate, endDate) {

    let filteredData = data.filter(e => {
        const [yearStr, monthStr] = e.evtDate.split(' ');
        const monthIndex = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].indexOf(monthStr);
        const evtDate = new Date(parseInt(yearStr, 10), monthIndex);
        return checkedState[industriesJSON.indexOf(e.industry)] && evtDate >= startDate && evtDate <= endDate;
    });

   
    let labels = industries.filter((_, index) => checkedState[index]);
    let dataCounts = labels.map(label => {
        return filteredData.filter(item => item.industry === industriesJSON[industries.indexOf(label)]).length;
    });

    const backgroundColors = [
        'rgba(102, 153, 255, 1)',   // Light Blue
        'rgba(68, 102, 204, 1)',    // Steel Blue
        'rgba(51, 102, 255, 1)',    // Cornflower Blue
        'rgba(102, 102, 255, 1)',   // Periwinkle Blue
        'rgba(0, 204, 204, 1)',     // Cyan
        'rgba(102, 178, 255, 1)',   // Sky Blue
        'rgba(0, 153, 204, 1)',     // Azure
        'rgba(102, 102, 255, 1)',   // Indigo
        'rgba(102, 153, 204, 1)',   // Cerulean Blue
        'rgba(153, 204, 255, 1)',   // Baby Blue
        'rgba(0, 153, 255, 1)',     // Dodger Blue
        'rgba(204, 153, 255, 1)'    // Lavender Blue
    ];

    const options = {
        responsive: true,
        plugins: {
            legend: { position: 'top' },
            title: { display: true, text: 'Cyberattacks Distribution Across Industries' },
        },
    };

    const dataSet = {
        labels, 
        datasets: [{
            data: dataCounts, 
            backgroundColor: backgroundColors.slice(0, labels.length), 
        }],
    };

    return <Pie options={options} data={dataSet} />;
}


export function GraphsComponent(props) { 
    switch (props.graphType) {
        case 'bar':
            return BarGraph(props.checkedState, props.startDate, props.endDate);
        case 'line':
            return LineGraph(props.checkedState, props.startDate, props.endDate);
        case 'pie': 
            return (
                <div className="pie-chart">
                {PieChart(props.checkedState, props.startDate, props.endDate)}
                </div>
            );
    }
}