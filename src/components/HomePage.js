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
        </body>
    );
};

export default HomePage;
