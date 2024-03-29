import React from 'react';
import ReactDOM from 'react-dom';
import { App } from './components/App.js';
import './styles/style2.css';
import 'bootstrap/dist/css/bootstrap.css';
import data from './data/AttackData.json'; //a sample list of dogs (model)


//render the App component here!


ReactDOM.render(
    <React.StrictMode>
            < App data={data}/>
    </React.StrictMode>,
    document.getElementById('root')
);



