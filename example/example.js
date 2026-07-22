import React from 'react'
import ReactDOM from 'react-dom'
import App from './App.js'
import data from './sample-data.js'

ReactDOM.render(
  React.createElement(App, { items: data }),
  document.getElementById('demo-container'),
)
