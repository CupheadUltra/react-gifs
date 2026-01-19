import React from "react";
import {
  SearchBox,
  SearchInput,
  SearchButton
} from "../styled/styled";

class GifSearch extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      query: ""
    };
  }

  onChange = (e) => {
    this.setState({ query: e.target.value });
  };

  onClick = () => {
    this.props.onSearch(this.state.query.trim());
  };

  render() {
    return (
      <SearchBox>
        <SearchInput
          type="text"
          placeholder="Введіть слово..."
          value={this.state.query}
          onChange={this.onChange}
        />
        <SearchButton onClick={this.onClick}>
          Пошук
        </SearchButton>
      </SearchBox>
    );
  }
}

export default GifSearch;
