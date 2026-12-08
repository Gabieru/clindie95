import { styled } from 'styled-components';
import { useAudioPreview } from '../../contexts/AudioContext';

const EXPONENTES_HISTORICOS = [
  'Javiera Mena',
  'Marineros',
  'Cristóbal Briceño',
  'Dënver',
  'Congelador',
  'Teleradio Donoso',
  'Gepe',
  'Astro',
  'Camila Moreno',
  'Ases Falsos',
  'Tenemos Explosivos',
  'Fother Muckers'
];

const OrigenesIndie = () => {
  const { currentArtist, status, playArtist } = useAudioPreview();

  return (
    <Container>
      <Title>Orígenes y evolución del indie chileno</Title>

      <Lead>
        El indie chileno nace de la autogestión obligada durante la dictadura en los años 80 y la
        retirada de las disqueras multinacionales a fines de los 90, lo que impulsó a los músicos
        a crear sus propios sellos y redes.
      </Lead>

      <Section>
        <SectionTitle>1. La raíz clandestina y el &quot;hazlo tú mismo&quot; (Años 80)</SectionTitle>
        <List>
          <ListItem>
            <strong>Resistencia y autogestión:</strong> durante la dictadura militar, el acceso a
            medios masivos y estudios profesionales era casi nulo para propuestas disidentes o
            experimentales.
          </ListItem>
          <ListItem>
            <strong>Circuito de casetes y tocatas:</strong> bandas de punk y post-punk (Pinochet
            Boys, Electrodomésticos, Índice de Desempleo) grababan de forma casera, copiaban sus
            casetes y organizaban tocatas en espacios como El Trolley o el Garage Internacional de
            Matucana.
          </ListItem>
          <ListItem>
            <strong>El antecedente de Los Prisioneros:</strong> su debut{' '}
            <em>La voz de los &apos;80</em> (1984) se gestó originalmente bajo el sello independiente
            Fusión de Carlos Fonseca, demostrando que se podía generar impacto masivo desde la
            periferia.
          </ListItem>
        </List>
      </Section>

      <Section>
        <SectionTitle>2. Vacío de la industria y primeros sellos (1995–2002)</SectionTitle>
        <List>
          <ListItem>
            <strong>Retiro de las multinacionales:</strong> tras el auge del &quot;Nuevo Rock
            Chileno&quot; a mediados de los 90, la crisis discográfica llevó a los grandes sellos a
            dejar de fichar artistas locales hacia fines de la década.
          </ListItem>
          <ListItem>
            <strong>Sellos autogestionados:</strong> los propios músicos fundaron casas
            discográficas para editar su material, destacando Combo Discos (1994, Pánico),
            Quemasucabeza (1998, miembros de Congelador) y Algo Records (2002, Guiso y The Ganjas).
          </ListItem>
          <ListItem>
            <strong>Circuitos de nicho:</strong> este ecosistema permitió que el noise, el post-rock
            y el rock experimental sobrevivieran al margen de las radios comerciales.
          </ListItem>
        </List>
      </Section >

      <Section>
        <SectionTitle>Primeros exponentes de los 2000</SectionTitle>
        <Lead>
          Gracias a esa autogestión cultivada durante décadas, en los años 2000 surgieron proyectos
          que consolidaron la escena independiente y la proyectaron fuera de las fronteras:
        </Lead>
        <Tags>
          {EXPONENTES_HISTORICOS.map((artista) => {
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

export default OrigenesIndie;
