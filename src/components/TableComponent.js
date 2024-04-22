import { React, useEffect, useRef } from 'react';
import data from '../data/AttackData.json';
import 'gridjs/dist/theme/mermaid.css';
import { AgGridReact } from 'ag-grid-react';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css'

export function TableComponent(props) {
    const rowData = data;
    const columnDefs = [
        {
            headerName: 'Date',
            field: 'evtDate',
            filter: true
        },
        {
            headerName: 'Location',
            field: 'country',
            filter: true
        },
        {
            headerName: 'Victim',
            field: 'organization',
            filter: true
        },
        {
            headerName: 'Industry',
            field: 'industry',
            filter: true
        },
        {
            headerName: 'Actor Location',
            field: 'actor_country',
            filter: true


        },
        {
            headerName: 'Actor',
            field: 'actor',
            filter: true

        },
        {
            headerName: 'Motive',
            field: 'motive',
            filter: true


        },
        {
            headerName: 'Type',
            field: 'event_type',
            filter: true


        },
        {
            headerName: 'Sub-Type',
            field: 'event_subtype',
            filter: true


        }
    ];

    return (
        <div className='ag-theme-alpine-dark' style={{ height: 500 }}>
            <AgGridReact
                rowData={rowData}
                columnDefs={columnDefs}
                pagination={true}
                search
                />
        </div>
    )
}
