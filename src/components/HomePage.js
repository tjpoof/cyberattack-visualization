import React from 'react';
import { HeaderNav } from './HeaderNav.js';
import { MiddleView } from './MiddleView.js';
import { Scripts } from './Scripts.js';

export function HomePage() {
    return (
        <body class="bodyPage">
            <HeaderNav />
            <MiddleView />
            <Scripts />
        </body>
    );
};

export default HomePage;
