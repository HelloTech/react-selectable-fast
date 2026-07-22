import React, { Component } from 'react'
import { object, node } from 'prop-types'
import SelectableContext from './SelectableContext.js'

class SelectAllButton extends Component {
  static propTypes = {
    children: object,
    component: node,
  }

  static defaultProps = {
    component: 'div',
  }

  static contextType = SelectableContext

  componentDidMount() {
    this.root.addEventListener('mousedown', e => e.stopPropagation())
  }

  getRootRef = c => (this.root = c)

  render() {
    return React.createElement(
      this.props.component,
      {
        ref: this.getRootRef,
        className: `selectable-select-all ${this.props.className}`,
        onClick: this.context.selectAll,
      },
      this.props.children,
    )
  }
}

export default SelectAllButton
