import { styled } from 'styled-components';
import { useAudioPreview } from '../../contexts/AudioContext';

const DISCOS = [
  {
    album: "La voz de los '80",
    artist: 'Los Prisioneros',
    year: '1984',
    note: 'Editado originalmente bajo el sello independiente Fusión; demostró el alcance masivo desde la autogestión.'
  },
  {
    album: 'Esquemas juveniles',
    artist: 'Javiera Mena',
    year: '2006',
    note: 'Piedra angular del Nuevo Pop Chileno nacido en redes digitales y circuitos independientes de los 2000.'
  },
  {
    album: 'Gepinto',
    artist: 'Gepe',
    year: '2005',
    note: 'Cruce entre folclor, lo-fi y uno pilares fundamentales de la canción independiente.'
  },
  {
    album: 'Juventud Americana',
    artist: 'Ases Falsos',
    year: '2012',
    note: 'Disco clave del indie chileno de inicios de década, con lírica cotidiana y guitarras heredadas del rock latino.'
  },
  {
    album: 'Nonato Coo',
    artist: 'Niños del cerro',
    year: '2017',
    note: 'Uno de los discos detonantes del neo indie chileno de los 2010, con lírica reflexiva y atmósferas envolventes.'
  },
  {
    album: 'Enola Gay',
    artist: 'Asia Menor',
    year: '2023',
    note: 'Uno de los discos detonantes de la Nueva Escena Chilena desde Temuco hacia todo el mundo.'
  },
  {
    album: 'Ahora o nunca',
    artist: 'Candelabro',
    year: '2023',
    note: 'Obra clave de la camada 2023 con arreglos de ensamble, épica generacional y espíritu comunitario autoria del mesias Ávila.'
  },
  {
    album: 'La Brea',
    artist: 'Hesse Kassel',
    year: '2025',
    note: 'Referente del cruce experimental, visualidad autogestionada y guitarras crudas.'
  },

];

const DiscosClave = () => {
  const { currentArtist, status, playArtist } = useAudioPreview();

  return (
    <Container>
      <Title>Discos clave del indie chileno</Title>
      <Subtitle>
        Selección de álbumes fundamentales que marcaron cada etapa. Haz clic en cualquiera para
        escuchar un extracto en el reproductor.
      </Subtitle>

      <Grid>
        {DISCOS.map((disco) => {
          const targetKey = `${disco.artist}::${disco.album}`;
          const isCurrent = currentArtist === targetKey;
          const isPlaying = isCurrent && status === 'playing';
          const isLoading = isCurrent && status === 'loading';

          return (
            <Card key={disco.album}>
              <CardHeader>
                <div>
                  <AlbumTitle>{disco.album}</AlbumTitle>
                  <ArtistLine>
                    {disco.artist} · {disco.year}
                  </ArtistLine>
                </div>
                <PlayButton
                  type="button"
                  $active={isPlaying || isLoading}
                  onClick={() => playArtist(disco.artist, disco.album)}
                >
                  {isLoading ? '...' : isPlaying ? '■ Detener' : '▶ Escuchar'}
                </PlayButton>
              </CardHeader>
              <Note>{disco.note}</Note>
            </Card>
          );
        })}
      </Grid>
    </Container>
  );
};

const Container = styled.div`
  display: block;
  padding: 12px;
  color: #111111;
  font-size: 13px;
  line-height: 1.5;
`;

const Title = styled.h2`
  margin: 0 0 6px 0;
  font-size: 15px;
  font-weight: bold;
`;

const Subtitle = styled.p`
  margin: 0 0 12px 0;
`;

const Grid = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const Card = styled.div`
  display: block;
  padding: 10px 12px;
  border: 2px inset #dfdfdf;
  background-color: #ffffff;
`;

const CardHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 6px;
`;

const AlbumTitle = styled.div`
  font-size: 13px;
  font-weight: bold;
`;

const ArtistLine = styled.div`
  font-size: 12px;
  color: #444444;
`;

const PlayButton = styled.button`
  flex-shrink: 0;
  padding: 4px 10px;
  border: ${({ $active }) => ($active ? '2px inset #808080' : '2px outset #ffffff')};
  background-color: ${({ $active }) => ($active ? '#000080' : '#ece9d8')};
  color: ${({ $active }) => ($active ? '#ffffff' : '#111111')};
  font-family: inherit;
  font-size: 12px;
  font-weight: bold;
  cursor: pointer;
`;

const Note = styled.p`
  margin: 0;
  font-size: 12px;
`;

export default DiscosClave;
