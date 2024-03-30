import React from 'react';
import ReactDOM from 'react-dom';
import { App } from './components/App.js';
import './styles/style.css';
import './styles/style2.css';
import 'bootstrap/dist/css/bootstrap.css';
import data from './data/AttackData.json'; //a sample list of dogs (model)


import { BrowserRouter } from 'react-router-dom';


//render the App component here!


/*ReactDOM.render(
    <React.StrictMode>
            < App data={data}/>
    </React.StrictMode>,
    document.getElementById('root')
);*/


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <React.StrictMode>
        <BrowserRouter>
            <App />
        </BrowserRouter>
    </React.StrictMode>
    
);




