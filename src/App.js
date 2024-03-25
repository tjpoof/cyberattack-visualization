import { HeaderNav } from './HeaderNav.js';
import { MiddleView } from './MiddleView.js';

export function App(props) {
    return (
        <body class="bodyPage">
            <HeaderNav/>
            <MiddleView/>
        </body>
    )
  }