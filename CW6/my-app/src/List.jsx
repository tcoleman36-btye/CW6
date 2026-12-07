import React, { Component } from 'react';

//we already have list in the app.js
class List extends Component {
    render() {
        return (
            <ul>
                {this.props.items.map(item => (
                    <li key={item.name} className="name">
                        {item.name}
                    </li>
                ))}
            </ul>
        );
    }
}

export default List;