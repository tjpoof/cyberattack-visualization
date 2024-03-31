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


/* 
export function TableComponent(props) {
    const wrapperRef = useRef(null);
    const grid = new Grid({
        columns: [
            {
                headerName: 'actor',
                },
            {
                headerName: 'evtDate',
                },
            {
                headerName: 'actor_type',
                
            },
            {
                headerName: 'organization',
                },
            {
                headerName: 'industry_code',
                
            },
            {
                headerName: 'industry',
                },
            {
                headerName: 'motive',
                
            },
            {
                headerName: 'event_type',
                
            },
            {
                headerName: 'event_subtype',
                
            },
            {
                headerName: 'description',
                },
            {
                headerName: 'source_url',
                
            },
            {
                headerName: 'country',
                },
            {
                headerName: 'actor_country',
                }
        ],
        className: {
            td: 'my-custom-td-class',
            container: 'grid-container',
            table: 'custom-table-classname'
        },
        data: data,
        resizable,
        sort,
        pagination,
        autoWidth,
        search
    },
    );

    useEffect(() => {
        grid.render(wrapperRef.current);
    });

    return (
        <div ref={wrapperRef} />
    );

}}
*/