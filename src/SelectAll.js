import React, { Component } from 'react'
import { object, node } from 'prop-types'

class SelectAllButton extends Component {
  static propTypes = {
    children: object,
    component: node,
  }

  static defaultProps = {
    component: 'div',
  }

  static contextTypes = {
    selectable: object,
  }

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
        onClick: this.context.selectable.selectAll,
      },
      this.props.children,
    )
  }
}

export default SelectAllButton
