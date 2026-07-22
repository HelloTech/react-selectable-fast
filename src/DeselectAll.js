import React, { Component } from 'react'
import { object, node } from 'prop-types'
import SelectableContext from './SelectableContext.js'

class DeselectAllButton extends Component {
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
        onClick: this.context.clearSelection,
        className: `selectable-deselect-all ${this.props.className}`,
      },
      this.props.children,
    )
  }
}

export default DeselectAllButton
