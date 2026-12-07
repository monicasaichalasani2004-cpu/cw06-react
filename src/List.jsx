import React, { Component } from 'react';

class List extends Component {
  render() {
    const { items = [] } = this.props;
    if (items.length === 0) return <p role="status">No matching items found.</p>;
    return <ul className="produce-list">{items.map(item => <li key={item.id ?? item.name}><span>{item.name}</span><small>{item.type}</small></li>)}</ul>;
  }
}
export default List;
