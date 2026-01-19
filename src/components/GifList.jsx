import React from "react";
import {
  GifGrid,
  GifItem,
  GifImage,
  ModalBackdrop,
  ModalContent,
  ModalImage,
  CloseButton
} from "../styled/styled";

class GifList extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      gifs: [],
      loading: false,
      error: null,
      modalGif: null
    };
  }

  componentDidUpdate(prevProps) {
    if (prevProps.keyword !== this.props.keyword && this.props.keyword) {
      this.fetchGifs(this.props.keyword);
    }
  }

  fetchGifs = (keyword) => {
    const API_KEY = "SBp8WtoLOSp9aQvL8zGMM20qKff2D2OI";
    const url = `https://api.giphy.com/v1/gifs/search?api_key=${API_KEY}&q=${keyword}&limit=12`;

    this.setState({ loading: true, error: null });

    fetch(url)
      .then(res => res.json())
      .then(data => {
        const gifs = data.data.map(item => ({
          id: item.id,
          url: item.images.fixed_width.url
        }));
        this.setState({ gifs, loading: false });
      })
      .catch(() => {
        this.setState({ error: "Помилка", loading: false });
      });
  };

  openModal = (url) => {
    this.setState({ modalGif: url });
  };

  closeModal = () => {
    this.setState({ modalGif: null });
  };

  render() {
    const { gifs, loading, error, modalGif } = this.state;

    return (
      <>
        {loading && <div>Завантаження...</div>}
        {error && <div>{error}</div>}

        <GifGrid>
          {gifs.map(g => (
            <GifItem key={g.id} onClick={() => this.openModal(g.url)}>
              <GifImage src={g.url} />
            </GifItem>
          ))}
        </GifGrid>

        {modalGif && (
          <ModalBackdrop onClick={this.closeModal}>
            <ModalContent onClick={e => e.stopPropagation()}>
              <CloseButton onClick={this.closeModal}>×</CloseButton>
              <ModalImage src={modalGif} />
            </ModalContent>
          </ModalBackdrop>
        )}
      </>
    );
  }
}

export default GifList;
