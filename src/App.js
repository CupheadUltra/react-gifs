import React from "react";
import GifSearch from "./components/GifSearch";
import GifList from "./components/GifList";
import { AppContainer, Title } from "./styled/styled";

class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      keyword: ""
    };
  }

  handleSearch = (query) => {
    this.setState({ keyword: query });
  };

  render() {
    return (
      <AppContainer>
        <Title>Пошук гіфок</Title>
        <GifSearch onSearch={this.handleSearch} />
        <GifList keyword={this.state.keyword} />
      </AppContainer>
    );
  }
}

export default App;
