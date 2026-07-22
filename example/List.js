import React, { Component } from 'react'
import { SelectAll, DeselectAll } from '../src/index.js'
import SelectableAlbum from './Album.js'

class List extends Component {
  shouldComponentUpdate(nextProps) {
    return nextProps.items !== this.props.items
  }

  render() {
    return React.createElement(
      'div',
      null,
      React.createElement('p', { className: 'not-selectable' }, 'Press ESC to clear selection'),
      React.createElement(
        'div',
        null,
        React.createElement(
          SelectAll,
          { className: 'selectable-button' },
          React.createElement('button', { type: 'button' }, 'Select all'),
        ),
        React.createElement(
          DeselectAll,
          { className: 'selectable-button' },
          React.createElement('button', { type: 'button' }, 'Clear selection'),
        ),
      ),
      React.createElement(
        'div',
        { className: 'albums' },
        this.props.items.map(item =>
          React.createElement(SelectableAlbum, {
            key: item.year,
            title: item.title,
            year: item.year,
          }),
        ),
      ),
    )
  }
}

export default List
