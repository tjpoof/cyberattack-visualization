import React from 'react';
import data from './data/AttackData.json'; //a sample list of dogs (model)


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