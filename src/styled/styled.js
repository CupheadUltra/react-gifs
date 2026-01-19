import styled from "styled-components";


export const AppContainer = styled.div`
  max-width: 900px;
  margin: 0 auto;
  padding: 20px;
  font-family: Arial, sans-serif;
`;

export const Title = styled.h1`
  text-align: center;
`;


export const SearchBox = styled.div`
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-bottom: 25px;
`;

export const SearchInput = styled.input`
  padding: 10px;
  width: 250px;
`;

export const SearchButton = styled.button`
  padding: 10px 16px;
  cursor: pointer;
`;


export const GifGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 15px;
`;

export const GifItem = styled.div`
  cursor: pointer;
`;

export const GifImage = styled.img`
  width: 100%;
  border-radius: 6px;
`;


export const ModalBackdrop = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.6);
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const ModalContent = styled.div`
  background: white;
  padding: 15px;
  border-radius: 8px;
  position: relative;
`;

export const ModalImage = styled.img`
  max-width: 90vw;
  max-height: 80vh;
`;

export const CloseButton = styled.div`
  position: absolute;
  top: 5px;
  right: 10px;
  font-size: 24px;
  cursor: pointer;
`;
