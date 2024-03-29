import React from 'react';
import { HomePage } from './HomePage.js';



export function App(props) {
    console.log(props.data)
    return (
        <HomePage />
    )
}

export default App;