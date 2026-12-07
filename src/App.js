import React, { Component } from 'react';
import HelloWorld from './HelloWorld.jsx';
import Counter from './Counter.jsx';
import List from './List.jsx';
import FilteredList from './FilteredList.jsx';
import './App.css';

const items = [
  { id: 1, name: 'Apple', type: 'Fruit' },
  { id: 2, name: 'Banana', type: 'Fruit' },
  { id: 3, name: 'Orange', type: 'Fruit' },
  { id: 4, name: 'Pineapple', type: 'Fruit' },
  { id: 5, name: 'Carrot', type: 'Vegetables' },
  { id: 6, name: 'Broccoli', type: 'Vegetables' },
  { id: 7, name: 'Spinach', type: 'Vegetables' },
  { id: 8, name: 'Cucumber', type: 'Vegetables' }
];
class App extends Component {
  render() {
    return <main><header><h1>Fresh Produce Inventory</h1><p>Monica Sai Chalasani | CW-06 React</p></header><div className="panel"><HelloWorld /></div><div className="panel"><Counter /></div><div className="columns"><section className="panel"><h2>All produce</h2><List items={items} /></section><div className="panel"><FilteredList items={items} /></div></div><footer>Web Programming · Fall 2026</footer></main>;
  }
}
export default App;
