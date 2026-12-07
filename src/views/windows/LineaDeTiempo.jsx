import { useState } from 'react';
import { styled } from 'styled-components';

const HITOS = [
  {
    era: '1980–1989',
    title: 'Raíz clandestina y casetes',
    summary:
      'Durante la dictadura, el acceso a medios y estudios era casi nulo. El circuito funcionó mediante casetes copiados a mano y tocatas en espacios alternativos como El Trolley o el Garage Internacional de Matucana.',
    highlights: [
      '1984: Primer impacto masivo desde la autogestión bajo el sello independiente Fusión.',
      'Consolidación de la ética "hazlo tú mismo" en grabaciones caseras y circuitos subterráneos.'
    ]
  },
  {
    era: '1995–2002',
    title: 'Vacío de la industria y primeros sellos',
    summary:
      'Tras el retiro de las multinacionales a fines de los 90, los propios músicos levantaron sus casas discográficas para sostener el noise, el post-rock y el rock experimental.',
    highlights: [
      '1994: Nace Combo Discos.',
      '1998: Se funda Quemasucabeza.',
      '2002: Aparece Algo Records, ampliando la red independiente.'
    ]
  },
  {
    era: '2005–2015',
    title: 'Boom de los 2000 y redes tempranas',
    summary:
      'La autogestión cultivada en los sellos independientes converge con MySpace, Fotolog y blogs musicales, dando paso a una generación con fuerte proyección internacional.',
    highlights: [
      'Consolidación de la escena independiente en medios digitales y festivales.',
      'Cruce entre pop electrónico, folk y canción de autor autogestionada.'
    ]
  },
  {
    era: '2023–2026',
    title: 'Boom 2023 y Nueva Escena Chilena',
    summary:
      'El boca a boca en Rate Your Music, Discord y TikTok impulsa un regreso a las guitarras crudas, descentralizado hacia regiones y sostenido por espacios comunitarios.',
    highlights: [
      '2023: Lanzamientos clave desde Santiago y regiones detonan una nueva ola comunitaria.',
      '2024–2026: Salto desde centros culturales como Rojas Magallanes y El Manduca hacia festivales masivos y giras internacionales.'
    ]
  }
];

const LineaDeTiempo = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const current = HITOS[selectedIndex];

  return (
    <Container>
      <Title>Línea de tiempo · Ciclos de autogestión (1980–2026)</Title>

      <Tabs>
        {HITOS.map((hito, index) => (
          <TabButton
            key={hito.era}
            type="button"
            $active={index === selectedIndex}
            onClick={() => setSelectedIndex(index)}
          >
            {hito.era}
          </TabButton>
        ))}
      </Tabs>

      <Panel>
        <EraBadge>{current.era}</EraBadge>
        <PanelTitle>{current.title}</PanelTitle>
        <Paragraph>{current.summary}</Paragraph>
        <List>
          {(current.highlights || []).map((item) => (
            <ListItem key={item}>{item}</ListItem>
          ))}
        </List>
      </Panel>
    </Container>
  );
};

const Container = styled.div`
  display: block;
  padding: 12px;
  color: #111111;
  font-size: 13px;
  line-height: 1.55;
`;

const Title = styled.h2`
  margin: 0 0 12px 0;
  font-size: 15px;
  font-weight: bold;
`;

const Tabs = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 12px;
`;

const TabButton = styled.button`
  padding: 5px 10px;
  border: ${({ $active }) => ($active ? '2px inset #808080' : '2px outset #ffffff')};
  background-color: ${({ $active }) => ($active ? '#000080' : '#ece9d8')};
  color: ${({ $active }) => ($active ? '#ffffff' : '#111111')};
  font-family: inherit;
  font-size: 12px;
  font-weight: bold;
  cursor: pointer;
`;

const Panel = styled.div`
  display: block;
  padding: 12px;
  border: 2px inset #dfdfdf;
  background-color: #ffffff;
`;

const EraBadge = styled.span`
  display: inline-block;
  margin-bottom: 6px;
  padding: 2px 6px;
  background-color: #000080;
  color: #ffffff;
  font-size: 11px;
  font-weight: bold;
`;

const PanelTitle = styled.h3`
  margin: 0 0 8px 0;
  font-size: 14px;
  font-weight: bold;
`;

const Paragraph = styled.p`
  margin: 0 0 10px 0;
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

export default LineaDeTiempo;
