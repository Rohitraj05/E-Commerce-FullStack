import React from 'react';
import ReactDOM from 'react-dom/client'; // Updated import for React 18
import App from './App';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { Provider } from 'react-redux'
import { store } from './app/store';



// Create a root
const root = ReactDOM.createRoot(document.getElementById('root'));

// Render the component
root.render(
  <>

     <Provider store={store}>
      <App />
    </Provider>,
  </>
);



 