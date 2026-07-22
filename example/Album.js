import React from 'react'
import { createSelectable } from '../src/index.js'
import Label from './Label.js'

function Album({
  selectableRef, selected, selecting, title, year,
}) {
  return React.createElement(
    'div',
    {
      ref: selectableRef,
      className: `
      ${(year === 10 || year === 27) && 'not-selectable'}
      item
      ${selecting && 'selecting'}
      ${selected && 'selected'}
    `,
    },
    React.createElement('div', { className: 'tick' }, '+'),
    React.createElement('h2', null, title),
    React.createElement('small', null, year),
    React.createElement(Label, { selected, selecting })
  )
}

export default createSelectable(Album)
