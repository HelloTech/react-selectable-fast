import React, { Component } from 'react'

class Counters extends Component {
  constructor(props) {
    super(props)
    this.state = {
      selectedItems: [],
      selectingItems: [],
    }
  }

  // called externally via a ref held by App, not from within this class
  // eslint-disable-next-line react/no-unused-class-component-methods
  handleSelecting = selectingItems => {
    if (selectingItems.length !== this.state.selectingItems.length) {
      this.setState({ selectingItems })
    }
  }

  // called externally via a ref held by App, not from within this class
  // eslint-disable-next-line react/no-unused-class-component-methods
  handleSelectionFinish = selectedItems => {
    this.setState({
      selectedItems,
      selectingItems: [],
    })

    // eslint-disable-next-line no-console
    console.log(`Finished selection ${selectedItems.length}`)
  }

  render() {
    const { selectedItems, selectingItems } = this.state

    return React.createElement(
      'p',
      null,
      'Selecting: ',
      React.createElement('span', { className: 'counter' }, selectingItems.length),
      React.createElement('br'),
      'Selected: ',
      React.createElement('span', { className: 'counter' }, selectedItems.length),
      React.createElement('br'),
      React.createElement('br')
    )
  }
}

export default Counters
