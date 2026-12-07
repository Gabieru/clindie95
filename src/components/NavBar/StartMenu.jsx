import { useContext, useState, useRef } from 'react';
import { styled } from 'styled-components';
import { WindowContext } from '../../contexts/WindowContext';
import { Button, MenuList, MenuListItem, Separator } from 'react95';
import { Shell3228, User1 } from '@react95/icons';
import windows from '../../views/windows';
import { func } from 'prop-types';

const StartMenu = ({ setDesktopOn }) => {
  const { setComputerState, openWindow } = useContext(WindowContext);
  const refMenu = useRef(undefined);
  const [open, setOpen] = useState(false);

  const toggleMenuShow = (state) => {
    setOpen(state);
    if (state) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }
  };

  const handleClickOutside = ({ target }) => {
    if (refMenu.current.contains(target)) return;
    toggleMenuShow(false);
  };

  const turnOffComputer = () => {
    setTimeout(() => {
      setDesktopOn(false);
      setTimeout(() => {
        setComputerState("off")
      }, 1000);
    }, 1000);
  };

  return (
    <Start ref={refMenu}>
      <SlidingDiv $isOpen={open}>
        {open && (
          <MenuContainer>
            <WindowsContainer>
              <Rotated>
                <BoldSpan>Windows</BoldSpan>
                <NormalSpan>95</NormalSpan>
              </Rotated>
            </WindowsContainer>
            <Separator orientation='vertical' size='120px' />
            <StyledMenuList
              onClick={() => toggleMenuShow(false)}
            >
              {windows.map((win) => (
                <StyledMenuListItem
                  key={win.id}
                  onClick={() => (win.link && win.onClick ? win.onClick() : openWindow(win.id))}
                >
                  <IconSlot>{win.icon ?? win.desktopIcon}</IconSlot>
                  <span>{win.title}</span>
                </StyledMenuListItem>
              ))}
              <Separator />
              <StyledMenuListItem onClick={() => turnOffComputer()}>
                <IconSlot><Shell3228 variant="32x32_4" /></IconSlot>
                <span>Apagar</span>
              </StyledMenuListItem>
            </StyledMenuList>
          </MenuContainer>
        )}
      </SlidingDiv>
      <StyledButton
        onClick={() => toggleMenuShow(!open)}
        active={open}
      >
        <User1 variant="22x22_4" />
        Start
      </StyledButton>
    </Start>
  )
};


StartMenu.propTypes = {
  setDesktopOn: func.isRequired,
};

const BoldSpan = styled.span`
  color: #bdbdbd;
  font-size: 18px;
  font-weight: bold;
`;

const MenuContainer = styled(MenuList)`
  display: flex;
`;

const NormalSpan = styled.span`
  font-size: 20px;
  color: #ffff;
`;

const Rotated = styled.div`
  transform: rotate(-90deg);
`;

const SlidingDiv = styled.div`
  bottom: 36px;
  max-height: ${({ $isOpen }) => $isOpen ? '420px' : 0};
  overflow: hidden;
  position: absolute;
`;

const Start = styled.div`
  position: relative;
  width: auto;
  flex-shrink: 0;
  padding-right: 8px;
`;

const StyledButton = styled(Button)`
  font-weight: bold;
  gap: 4px;
  height: 30px;
`;

const StyledMenuList = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  min-width: 220px;
  width: max-content;
`;

const StyledMenuListItem = styled(MenuListItem)`
  cursor: pointer !important;
  display: flex !important;
  justify-content: flex-start !important;
  align-items: center !important;
  text-align: left !important;
  width: 100%;
  gap: 10px;
  padding: 4px 12px 4px 8px !important;
  white-space: nowrap;
`;

const IconSlot = styled.span`
  width: 32px;
  height: 32px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
`;

const WindowsContainer = styled.div`
  align-items: center;
  background-color: #808080;
  color: white;
  display: flex;
  justify-content: center;
  padding: 0px 0px;
  user-select: none;
  width: 40px;
`;

export default StartMenu;
