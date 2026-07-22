import React, { Component } from 'react'
import { object, bool } from 'prop-types'
import getBoundsForNode from './getBoundsForNode.js'

const createSelectable = WrappedComponent =>
  class SelectableItem extends Component {
    static propTypes = {
      selected: bool,
    }

    static defaultProps = {
      selected: false,
    }

    static contextTypes = {
      selectable: object,
    }

    constructor(props) {
      super(props)
      this.state = {
        selected: props.selected,
        selecting: false,
      }
    }

    componentDidMount() {
      this.registerSelectable()
    }

    componentWillUnmount() {
      this.context.selectable.unregister(this)
    }

    registerSelectable = containerScroll => {
      this.bounds = getBoundsForNode(this.node, containerScroll)
      this.context.selectable.register(this)
    }

    selectableRef = ref => (this.node = ref)

    render() {
      return React.createElement(WrappedComponent, {
        ...this.props,
        selected: this.state.selected,
        selecting: this.state.selecting,
        selectableRef: this.selectableRef,
      })
    }
  }

export default createSelectable
