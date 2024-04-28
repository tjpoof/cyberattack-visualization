import React from 'react';
import { HeaderNav } from './HeaderNav.js';
import { MiddleView } from './MiddleView.js';
import { Scripts } from './Scripts.js';

export function HomePage() {
    return (
        <body className="bodyPage">
            <HeaderNav />
            <MiddleView />
            <Scripts />
            <footer>
        <small>Cyberattack Data Analytics by TJ Harrison, James Donlon, Sean Diep </small>
      </footer>
        </body>
    );
};

export default HomePage;
