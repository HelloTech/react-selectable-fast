import React, { Component, createRef } from 'react'
import { SelectableGroup } from '../src/index.js'
import Counters from './Counters.js'
import List from './List.js'

class App extends Component {
  constructor(props) {
    super(props)
    this.state = {
      disableFirstRow: false,
    }
  }

  countersRef = createRef()

  handleSelecting = selectingItems => {
    this.countersRef.current.handleSelecting(selectingItems)
  }

  handleSelectionFinish = selectedItems => {
    this.countersRef.current.handleSelectionFinish(selectedItems)
  }

  handleSelectionClear() {
    console.log('Cancel selection') // eslint-disable-line no-console
  }

  toggleFirstRow = () => {
    this.setState(state => ({ disableFirstRow: !state.disableFirstRow }))
  }

  toggleOrder = () => {
    this.setState(state => ({ reversed: !state.reversed }))
  }

  render() {
    const { items } = this.props
    const { disableFirstRow, reversed } = this.state

    const itemsToRender = disableFirstRow ? items.slice(5) : items
    const orderedItems = reversed ? itemsToRender.slice().reverse() : itemsToRender

    return React.createElement(
      'div',
      null,
      React.createElement(Counters, { ref: this.countersRef }),
      React.createElement(
        'button',
        { type: 'button', onClick: this.toggleFirstRow },
        'Toggle first row'
      ),
      React.createElement('button', { type: 'button', onClick: this.toggleOrder }, 'Toggle order'),
      React.createElement(
        SelectableGroup,
        {
          ref: ref => (window.selectableGroup = ref),
          className: 'main',
          clickClassName: 'tick',
          enableDeselect: true,
          tolerance: 0,
          deselectOnEsc: false,
          allowClickWithoutSelected: false,
          duringSelection: this.handleSelecting,
          onSelectionClear: this.handleSelectionClear,
          onSelectionFinish: this.handleSelectionFinish,
          ignoreList: ['.not-selectable'],
        },
        React.createElement(List, { items: orderedItems })
      )
    )
  }
}

export default App
