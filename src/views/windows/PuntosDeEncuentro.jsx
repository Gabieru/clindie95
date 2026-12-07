import { styled } from 'styled-components';
import ElManducaImg from '../../assets/images/el-manduca.jpg';

const LUGARES = [
  'Cajacústica',
  'Centro Cultural Rojas Magallanes',
  'Matucana 100',
  'Bar de René',
  'Sala Metrónomo',
  'Bar El Clan',
];

const PuntosDeEncuentro = () => {
  return (
    <Container>
      <Intro>
        El indie se origina desde la comunidad, la autogestión y las ganas de crear música y
        experiencias por amor a la música, este se concentra en puntos claves de Santiago, algunos
        de estos reconocidos puntos son los siguientes:
      </Intro>

      <ImageCard>
        <StyledImg src={ElManducaImg} alt="El Manduca" />
        <Subtitle>El Manduca</Subtitle>
      </ImageCard>

      <List>
        {LUGARES.map((lugar) => (
          <ListItem key={lugar}>{lugar}</ListItem>
        ))}
      </List>
    </Container>
  );
};

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 12px;
  color: #111111;
  font-size: 14px;
  line-height: 1.5;
`;

const Intro = styled.p`
  margin: 0;
  font-weight: 500;
`;

const ImageCard = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 8px;
  border: 2px inset #dfdfdf;
  background-color: #ffffff;
`;

const StyledImg = styled.img`
  width: 100%;
  height: auto;
  max-height: 360px;
  object-fit: cover;
  display: block;
`;

const Subtitle = styled.span`
  font-size: 14px;
  font-weight: bold;
`;

const List = styled.ul`
  margin: 0;
  padding-left: 20px;
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const ListItem = styled.li`
  font-size: 13px;
`;

export default PuntosDeEncuentro;
