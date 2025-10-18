import * as serviceWorker from './serviceWorker';

import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import SamuraiJSApp from './App';

const rootElement = document.getElementById('root');

const root = rootElement && ReactDOM.createRoot(rootElement);

root?.render(<SamuraiJSApp />);

serviceWorker.unregister();
