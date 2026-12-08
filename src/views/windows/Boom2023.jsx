import { styled } from 'styled-components';
import { useAudioPreview } from '../../contexts/AudioContext';

const EXPONENTES_ACTUALES = [
  'Diego Lorenzini',
  'Matías Ávila',
  'Hesse Kassel',
  'Déjenme Dormir',
  'Niños del Cerro',
  'Asia Menor',
  'Inundaremos',
  'Alfilera',
  'Dulce y Agraz',
  'Estoy Bien',
  'teodioteodio',
  'Chini.png',
  'Camara Chilena De la Destrucción',
  'Rena en el siglo 40',
  'Todos Mis Amigos Estan Tristes',
  'Fonosida',
  'Cóclea',
  'Candelabro',
  'Poder Fantasma',
  'El Cómodo Silencio De Los Que Hablan Poco'
];

const Boom2023 = () => {
  const { currentArtist, status, playArtist } = useAudioPreview();

  return (
    <Container>
      <Title>Boom 2023–2026 · La Nueva Escena Chilena</Title>

      <Lead>
        Desde 2023 estalló una nueva ola bautizada como la &quot;Nueva Escena Chilena&quot;, donde
        la autogestión volvió a dar frutos hasta captar la atención de medios, productoras,
        festivales masivos y giras internacionales entre 2024 y 2026.
      </Lead>

      <Section>
        <SectionTitle>1. El punto de partida: Foros, Discord y autogestión (2023)</SectionTitle>
        <List>
          <ListItem>
            <strong>El boca a boca digital:</strong> a diferencia de los 2000 con MySpace y Fotolog,
            este boom se gestó en comunidades de Rate Your Music, Discord, TikTok y medios
            digitales independientes.
          </ListItem>
          <ListItem>
            <strong>Discos detonantes de 2023:</strong> <em>Enola Gay</em> (Asia Menor),{' '}
            <em>Ahora o nunca</em> (Candelabro) y <em>El día libre de Pólux</em> (Chini.png)
            pusieron al circuito bajo el radar.
          </ListItem>
          <ListItem>
            <strong>Regreso a las guitarras y descentralización:</strong> volvió el formato banda con
            sonidos crudos (post-punk, math rock, shoegaze, emo) y protagonismo inédito de regiones
            como Temuco, Chillán y Concepción.
          </ListItem>
        </List>
      </Section>

      <Section>
        <SectionTitle>2. El salto al mainstream y nuevos territorios (2024–2026)</SectionTitle>
        <List>
          <ListItem>
            <strong>De centros culturales a grandes escenarios:</strong> bandas nacidas en espacios
            autogestionados (como el Rojas Magallanes en La Florida) pasaron a los carteles
            principales de Lollapalooza Chile y Fauna Primavera.
          </ListItem>
          <ListItem>
            <strong>Internacionalización:</strong> durante los años venideros, bandas como Hesse
            Kassel, Candelabro, Niños del Cerro, entre otras, giraron por México y Latinoamérica,
            despertando interés de prensa internacional que mira a Chile como foco del rock
            alternativo en español.
          </ListItem>
        </List>
      </Section >

      <Section>
        <SectionTitle>3. Diferencias clave con el boom de los 2000</SectionTitle>
        <List>
          <ListItem>
            <strong>De la pista de baile a la catarsis:</strong> frente al synth-pop luminoso del
            Nuevo Pop Chileno, la camada actual apuesta por letras existenciales, irónicas o
            políticas, canciones largas y arreglos de ensamble.
          </ListItem>
          <ListItem>
            <strong>Comunidad sobre competencia:</strong> colectivos cruzados, nuevos sellos
            independientes (Registro Móvil, Fisura, JoyBoy Records) y una identidad periférica
            alejada del circuito tradicional de Providencia o Ñuñoa.
          </ListItem>
        </List>
      </Section >

      <Section>
        <SectionTitle>Mis favoritos de la escena</SectionTitle>
        <Tags>
          {EXPONENTES_ACTUALES.map((artista) => {
            const isCurrent = currentArtist === artista;
            const isPlaying = isCurrent && status === 'playing';
            const isLoading = isCurrent && status === 'loading';
            return (
              <ArtistButton
                key={artista}
                type="button"
                $active={isPlaying || isLoading}
                onClick={() => playArtist(artista)}
                title={`Escuchar preview de ${artista}`}
              >
                <span>{isLoading ? '...' : isPlaying ? '■' : '▶'}</span>
                <span>{artista}</span>
              </ArtistButton>
            );
          })}
        </Tags>
      </Section>
    </Container >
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
  margin: 0 0 10px 0;
  font-size: 15px;
  font-weight: bold;
`;

const Lead = styled.p`
  margin: 0 0 10px 0;
`;

const Section = styled.div`
  display: block;
  padding: 10px 12px;
  margin-bottom: 12px;
  border: 2px inset #dfdfdf;
  background-color: #ffffff;
`;

const SectionTitle = styled.h3`
  margin: 0 0 8px 0;
  font-size: 13px;
  font-weight: bold;
`;

const List = styled.ul`
  display: block;
  list-style: disc;
  margin: 0;
  padding-left: 20px;
`;

const ListItem = styled.li`
  display: list-item;
  margin-bottom: 6px;
  &:last-child {
    margin-bottom: 0;
  }
`;

const Tags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
`;

const ArtistButton = styled.button`
display: inline - flex;
align - items: center;
gap: 5px;
padding: 4px 9px;
border: ${({ $active }) => ($active ? '2px inset #808080' : '2px outset #ffffff')};
background - color: ${({ $active }) => ($active ? '#000080' : '#ece9d8')};
color: ${({ $active }) => ($active ? '#ffffff' : '#111111')};
font - family: inherit;
font - size: 12px;
font - weight: bold;
cursor: pointer;
`;

export default Boom2023;
