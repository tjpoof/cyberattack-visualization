import { React, useEffect, useRef } from 'react';
import data from '../data/AttackData.json';
import { Grid } from 'gridjs';
import 'gridjs/dist/theme/mermaid.css';


export function TableComponent(props) {
    const wrapperRef = useRef(null);
    const grid = new Grid({
        columns: [
            {
                name: 'actor', 
                hidden: false
            },
            {
                name: 'evtDate', 
                hidden: false
            },
            {
                name: 'actor_type',
                hidden: true
            },    
            {
                name: 'organization', 
                hidden: false
            },
            {
                name: 'industry_code', 
                hidden: true
            },
            {
                name: 'industry',   
                hidden: false
            },
            {
                name: 'motive', 
                hidden: true
            },
            {
                name: 'event_type', 
                hidden: true
            },
            {
                name: 'event_subtype',  
                hidden: true
            },
            {
                name: 'description',   
                hidden: false
            },
            {
                name: 'source_url',  
                hidden: true
            },
            {
                name: 'country', 
                hidden: false
            },
            {
                name: 'actor_country',  
                hidden: false
            }
            ],
        data: data,
        resizable: true,
        sort: true,
        pagination: true,
        autoWidth: true,
        search: true
    });

    useEffect(() => {
        grid.render(wrapperRef.current);
    });

    return (
        <div ref={wrapperRef} />
    );

}

{/* 
export function table(props) {
    const attackData = Reace.useMemo(() => attackData, []);
    const columns = React.useMemo(() => [
        {
            Header: "Date",
            accessor: "evtDate",
        },
        {
            Header: "Location",
            accessor: "country",
        },
        {
            Header: "Victim",
            accessor: "organization",
        },
        {
            Header: "Industry",
            accessor: "industry",
        },
        {
            Header: "Actor Location",
            accessor: "actor_country",
        },
        {
            Header: "Actor",
            accessor: "actor",
        },
        {
            Header: "Motive",
            accessor: "motive",
        },
        {
            Header: "Type",
            accessor: "event_type",
        },
        {
            Header: "Sub-Type",
            accessor: "event_substype",
        },
    ]);


}
*/}