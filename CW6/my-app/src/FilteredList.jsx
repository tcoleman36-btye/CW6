import React, { Component } from 'react';
import List from './List';
import {DropdownButton, MenuItem} from 'react-bootstrap';

class FilteredList extends Component {
    constructor(props) {
        super(props);
        
        this.state = {
        search: "",
        type: "All"  // Add this line
        };
    }
    
    onFilter = (eventKey) => {
      this.setState({type: eventKey});
    }

    filterItem = (item) => {
        const matchesSearch = item.name
         .toLowerCase()
         .includes(this.state.search);
        const matchesType = this.state.type === "All" 
          || item.type === this.state.type;
        return matchesSearch && matchesType;
    }
    
    render() {
        return(
        <>
           <List items={this.props.items.filter(this.filterItem)} />

            <DropdownButton id="produce-type" title="Filter" onSelect={this.onFilter}>
              <MenuItem eventKey="All">All</MenuItem>
              <MenuItem eventKey="Fruit">Fruit</MenuItem>
              <MenuItem eventKey="Vegetable">Vegetables</MenuItem>
           </DropdownButton>
        </>
        );
    }
}

export default FilteredList;

