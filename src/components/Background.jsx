import { useContext } from 'react';
import { node } from 'prop-types';
import { styled } from 'styled-components';
import { WindowContext } from '../contexts/WindowContext';
import desktopBg from '../assets/wallpaper/desktop-bg.jpg';


const Background = ({ children }) => {
  const { computerState } = useContext(WindowContext);

  return (
    <Container>
      <BackgroundDiv 
        $off={computerState === "off"}
        $bgon={computerState === "loading" || computerState === "desktop"}
        $bgimg={computerState}
      >
        {children}
      </BackgroundDiv>
    </Container>
  )
}

Background.defaultProps = {
  children: null,
}

Background.propTypes = {
  children: node,
}

const BackgroundDiv = styled.div`
  background-color: ${({ $bgon, $bgimg, theme }) =>
    !$bgon
      ? theme.colors.darkgray
      : $bgimg === "loading"
        ? "#2d5a88"
        : "#faf7f2"};
  background-image: ${({ $bgon, $bgimg }) =>
    $bgon && $bgimg === "desktop" ? `url(${desktopBg})` : "none"};
  background-position: center;
  background-repeat: no-repeat;
  background-size: contain;
  height: 90vh;
  width: 80vw;
  border-radius: 8px;

  &:before {
    content: " ";
    display: block;
    position: absolute;
    top: 0;
    left: 0;
    bottom: 0;
    right: 0;
    background: linear-gradient(
      to bottom,
      rgba(18, 16, 16, 0) 50%,
      rgba(0, 0, 0, 0.25) 50%
    );
    background-size: 100% 2px;
    z-index: 100;
    pointer-events: none;
  }
`;

const Container = styled.div`
  align-items: center;
  display: flex;
  justify-content: center;
  height: 100vh;
  width: 100vw;
`;

export default Background;
