import React, { Component } from 'react';
import List from './List.jsx';
import { filterItems } from './filter.js';

class FilteredList extends Component {
  state = { search: '', type: 'All' };
  render() {
    const { search, type } = this.state;
    const matches = filterItems(this.props.items || [], search, type);
    return <section><h2>Find produce</h2><div className="filters"><label>Search by name<input type="search" placeholder="e.g. apple" value={search} onChange={e => this.setState({search: e.target.value})} /></label><label>Category<select value={type} onChange={e => this.setState({type: e.target.value})}><option>All</option><option>Fruit</option><option>Vegetables</option></select></label></div><p className="muted" aria-live="polite">{matches.length} item(s) found</p><List items={matches} /></section>;
  }
}
export default FilteredList;
