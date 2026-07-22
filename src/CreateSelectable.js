import React, { Component } from 'react'
import { bool } from 'prop-types'
import getBoundsForNode from './getBoundsForNode.js'
import SelectableContext from './SelectableContext.js'

const createSelectable = WrappedComponent =>
  class SelectableItem extends Component {
    static propTypes = {
      selected: bool,
    }

    static defaultProps = {
      selected: false,
    }

    static contextType = SelectableContext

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
      this.context.unregister(this)
    }

    registerSelectable = containerScroll => {
      this.bounds = getBoundsForNode(this.node, containerScroll)
      this.context.register(this)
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
