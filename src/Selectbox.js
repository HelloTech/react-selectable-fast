import React, { Component } from 'react'
import { bool, string } from 'prop-types'

class Selectbox extends Component {
  static propTypes = {
    fixedPosition: bool,
    className: string,
  }

  static defaultProps = {
    className: 'selectable-selectbox',
  }

  constructor(props) {
    super(props)
    this.state = {
      boxTop: 0,
      boxLeft: 0,
      boxWidth: 0,
      boxHeight: 0,
      isBoxSelecting: false,
    }
  }

  // called externally via a ref held by SelectableGroup, not from within this class
  // eslint-disable-next-line react/no-unused-class-component-methods
  getRef = () => this.selectbox

  getSelectboxRef = c => (this.selectbox = c)

  render() {
    const boxStyle = {
      left: this.state.boxLeft,
      top: this.state.boxTop,
      width: this.state.boxWidth,
      height: this.state.boxHeight,
      zIndex: 9000,
      position: this.props.fixedPosition ? 'fixed' : 'absolute',
      cursor: 'default',
    }

    return React.createElement(
      'div',
      null,
      this.state.isBoxSelecting
        && React.createElement('div', {
          ref: this.getSelectboxRef,
          style: boxStyle,
          className: this.props.className,
        })
    )
  }
}

export default Selectbox
