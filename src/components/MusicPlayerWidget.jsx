import { styled } from 'styled-components';
import { Button, Frame, ProgressBar, Window, WindowContent, WindowHeader } from 'react95';
import { useAudioPreview } from '../contexts/AudioContext';

const MusicPlayerWidget = () => {
  const { currentArtist, trackInfo, progress, volume, setVolume, status, errorMessage, stopAudio } =
    useAudioPreview();

  if (status === 'idle') {
    return null;
  }

  return (
    <PlayerWindow>
      <Header>
        <span>♪ Reproductor Indie 95</span>
        <CloseBtn size="sm" onClick={stopAudio} title="Cerrar reproductor">
          ✕
        </CloseBtn>
      </Header>

      <Content>
        {status === 'loading' && (
          <StatusBox>Buscando preview de {currentArtist}...</StatusBox>
        )}

        {status === 'error' && <StatusBox>{errorMessage}</StatusBox>}

        {status === 'playing' && trackInfo && (
          <TrackLayout>
            {trackInfo.artworkUrl && (
              <CoverFrame variant="well">
                <CoverImg src={trackInfo.artworkUrl} alt={trackInfo.albumName || trackInfo.trackName} />
              </CoverFrame>
            )}

            <Meta>
              <TrackTitle>{trackInfo.trackName}</TrackTitle>
              <ArtistName>{trackInfo.artistName}</ArtistName>
              {trackInfo.albumName && (
                <AlbumInfo>
                  {trackInfo.albumName}
                  {trackInfo.year ? ` (${trackInfo.year})` : ''}
                </AlbumInfo>
              )}
              {trackInfo.genre && <GenreTag>{trackInfo.genre}</GenreTag>}
            </Meta>

            <ProgressWrap>
              <ProgressBar value={progress} />
            </ProgressWrap>

            <VolumeRow>
              <VolumeLabel htmlFor="player-volume">
                Vol: {Math.round(volume * 100)}%
              </VolumeLabel>
              <VolumeSlider
                id="player-volume"
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={volume}
                onChange={(e) => setVolume(e.target.value)}
              />
            </VolumeRow>

            <Controls>
              <Button size="sm" onClick={stopAudio} fullWidth>
                ■ Detener preview
              </Button>
            </Controls>
          </TrackLayout>
        )}
      </Content>
    </PlayerWindow>
  );
};

const PlayerWindow = styled(Window)`
  position: absolute;
  top: 16px;
  right: 16px;
  width: 240px;
  z-index: 90;
`;

const Header = styled(WindowHeader)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12px;
`;

const CloseBtn = styled(Button)`
  min-width: 20px;
  height: 20px;
  padding: 0 4px;
  font-size: 11px;
`;

const Content = styled(WindowContent)`
  padding: 10px;
`;

const StatusBox = styled.div`
  font-size: 12px;
  padding: 8px 4px;
  text-align: center;
`;

const TrackLayout = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const CoverFrame = styled(Frame)`
  padding: 4px;
  width: 100%;
  background: #000000;
`;

const CoverImg = styled.img`
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 1 / 1;
  object-fit: cover;
`;

const Meta = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

const TrackTitle = styled.div`
  font-size: 13px;
  font-weight: bold;
  line-height: 1.25;
`;

const ArtistName = styled.div`
  font-size: 12px;
`;

const AlbumInfo = styled.div`
  font-size: 11px;
  color: #444444;
`;

const GenreTag = styled.span`
  align-self: flex-start;
  margin-top: 2px;
  padding: 1px 6px;
  border: 1px solid #808080;
  background: #ece9d8;
  font-size: 10px;
`;

const ProgressWrap = styled.div`
  width: 100%;
`;

const VolumeRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const VolumeLabel = styled.label`
  font-size: 11px;
  min-width: 52px;
`;

const VolumeSlider = styled.input`
  flex: 1;
  cursor: pointer;
  accent-color: #000080;
`;

const Controls = styled.div`
  display: flex;
`;

export default MusicPlayerWidget;
