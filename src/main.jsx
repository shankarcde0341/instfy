import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
<<<<<<< HEAD
import ReactDOM from "react-dom/client";
import { BrowserRouter } from 'react-router-dom'
=======
>>>>>>> bd2c4970ea40a370b1ad4704a60486d67a9cedc7
import './index.css'
import App from './App.jsx'
import './assets/css/style.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import './assets/css/userlogin.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
