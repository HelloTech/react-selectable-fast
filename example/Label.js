import React from 'react'

function Label({ selecting, selected }) {
  return React.createElement(
    'div',
    { className: 'album-label' },
    'Selecting: ',
    React.createElement('span', null, `${selecting}`),
    React.createElement('br'),
    'Selected: ',
    React.createElement('span', null, `${selected}`),
  )
}

export default Label
