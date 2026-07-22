import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.js'
import data from './sample-data.js'

const root = createRoot(document.getElementById('demo-container'))
root.render(React.createElement(App, { items: data }))
