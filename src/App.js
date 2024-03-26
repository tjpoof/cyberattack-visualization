import { HeaderNav } from './HeaderNav.js';
import { MiddleView } from './MiddleView.js';
import { Scripts } from './Scripts.js';

export function App(props) {
    return (
        <body class="bodyPage">
            <HeaderNav/>
            <MiddleView/>
            <Scripts/>
        </body>
    )
  }