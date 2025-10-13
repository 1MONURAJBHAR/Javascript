import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'



createRoot(document.getElementById('root')).render(
  
    <App />

)

/**React (via Vite or Create React App) doesn’t automatically include every CSS file in your src folder.
You must explicitly import each CSS file you want to use in your component or entry file (main.jsx or App.jsx). */