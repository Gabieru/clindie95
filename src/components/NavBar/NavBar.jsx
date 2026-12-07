import { styled } from 'styled-components';
import StartMenu from './StartMenu';
import Time from './Time';
import { AppBar, Frame, Toolbar } from 'react95';
import { arrayOf, func, node, shape, string } from 'prop-types';
import { useAudioPreview } from '../../contexts/AudioContext';

const NavBar = ({ className, setDesktopOn, activeIcons, onToggleIcon }) => {
  const { currentArtist, currentTrack, status, errorMessage, stopAudio } = useAudioPreview();

  return (
    <StyledAppBar className={className}>
      <StyledToolbar>
        <ToolbarItems>
          <LeftSide>
            <StartMenu setDesktopOn={setDesktopOn} />
            {
              activeIcons.map((icon) => (
                <StyledFrame
                  key={icon.id}
                  onClick={() => onToggleIcon(icon.id)}
                  variant={icon.active ? 'status' : ''}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '0 8px', whiteSpace: 'nowrap' }}
                >
                  {icon.icon}
                  <span style={{ fontSize: '12px' }}>
                    {(icon.title || icon.id).split(' ')[0]}
                  </span>
                </StyledFrame>
              ))
            }
          </LeftSide>
          <RightSide>
            {status !== 'idle' && (
              <PlayerTray variant="well" title={errorMessage || `${currentArtist} — ${currentTrack || ''}`}>
                <PlayerText>
                  {status === 'loading' && `Cargando ${currentArtist}...`}
                  {status === 'playing' && `♪ ${currentArtist} — ${currentTrack}`}
                  {status === 'error' && errorMessage}
                </PlayerText>
                <StopBtn type="button" onClick={stopAudio} title="Detener audio">
                  ■
                </StopBtn>
              </PlayerTray>
            )}
            <Time />
          </RightSide>
        </ToolbarItems>
      </StyledToolbar>
    </StyledAppBar>
  )
};

NavBar.defaultProps = {
  className: '',
  activeIcons: [],
};

NavBar.propTypes = {
  className: string,
  setDesktopOn: func.isRequired,
  activeIcons: arrayOf(shape({
    id: string,
    icon: node,
  })),
  onToggleIcon: func.isRequired,
};

const LeftSide = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 6px;
`;

const RightSide = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
`;

const PlayerTray = styled(Frame)`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 28px;
  padding: 0 8px;
  max-width: 240px;
  font-size: 11px;
`;

const PlayerText = styled.span`
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const StopBtn = styled.button`
  border: 1px outset #ffffff;
  background: #c0c0c0;
  font-size: 10px;
  line-height: 1;
  padding: 2px 4px;
  cursor: pointer;
`;

const StyledAppBar = styled(AppBar)`
  z-index: 100;
  height: 40px;
  justify-content: center;
  padding-top: 2px;
`;

const StyledFrame = styled(Frame)`
  height: 30px;
  width: auto;
  padding: 0 10px;
  flex-shrink: 0;
  cursor: pointer;
`;

const StyledToolbar = styled(Toolbar)`
  justify-content: space-between;
  height: 40px;
`;

const ToolbarItems = styled.div`
  display: flex;
  justify-content: space-between;
  position: relative;
  width: 100%;
`;

export default NavBar;
