import styled from "styled-components";

/* --- Модалка --- */

export const ModalBackdrop = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  justify-content: center;
  align-items: center;
  animation: fadeIn 0.25s ease;

  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
`;

export const ModalContent = styled.div`
  background: white;
  padding: 15px;
  border-radius: 10px;
  max-width: 90%;
  max-height: 90%;
  overflow: hidden;
  animation: scaleIn 0.25s ease;
  position: relative;

  @keyframes scaleIn {
    from { transform: scale(0.8); opacity: 0; }
    to { transform: scale(1); opacity: 1; }
  }
`;

export const ModalImage = styled.img`
  display: block;
  max-width: 100%;
  max-height: 80vh;
  border-radius: 8px;
`;

export const CloseButton = styled.div`
  position: absolute;
  top: 8px;
  right: 12px;
  font-size: 26px;
  font-weight: bold;
  cursor: pointer;
  color: #444;
  user-select: none;
  
  &:hover {
    color: #000;
  }
`;
