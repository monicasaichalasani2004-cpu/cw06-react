import React, { Component } from 'react';

class Counter extends Component {
  state = { count: 0 };
  increment = () => this.setState(prev => ({ count: prev.count + 1 }));
  decrement = () => this.setState(prev => ({ count: prev.count - 1 }));
  reset = () => this.setState({ count: 0 });
  render() {
    return <section><h2>Counter</h2><p>Count: <strong aria-live="polite">{this.state.count}</strong></p><div className="buttons"><button onClick={this.increment}>Increase</button><button onClick={this.decrement}>Decrease</button><button className="secondary" onClick={this.reset}>Reset</button></div></section>;
  }
}
export default Counter;
