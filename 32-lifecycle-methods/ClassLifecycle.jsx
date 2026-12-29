import { Component } from 'react'

// Lifecycle methods work only in class components
export default class ClassLifecycle extends Component {
  constructor(props) {
    super(props)
    this.state = { count: 0 }
    console.log('1. constructor')
  }

  componentDidMount() {
    console.log('3. componentDidMount')
  }

  // Return false to stop the re-render
  shouldComponentUpdate(nextProps, nextState) {
    console.log('4. shouldComponentUpdate')
    return nextState.count !== this.state.count
  }

  componentDidUpdate(prevProps, prevState) {
    console.log('5. componentDidUpdate:', prevState.count, '->', this.state.count)
  }

  componentWillUnmount() {
    console.log('6. componentWillUnmount')
  }

  render() {
    console.log('2. render')
    return (
      <div>
        <h2>Class component</h2>
        <p>Count: {this.state.count}</p>
        <button onClick={() => this.setState({ count: this.state.count + 1 })}>
          Update class
        </button>
      </div>
    )
  }
}
