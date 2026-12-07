import { styled } from 'styled-components';
import FuturoIndieImg from '../../assets/images/futuro-indie.jpg';

const FuturoDelIndie = () => {
  return (
    <Container>
      <Title>Sobre este trabajo · Tesis sobre el futuro del indie chileno</Title>

      <ImageCard>
        <StyledImg src={FuturoIndieImg} alt="Nueva generación de bandas indie chilenas" />
      </ImageCard>

      <Section>
        <SectionTitle>1. Hipótesis</SectionTitle>
        <Paragraph>
          La consolidación y proyección futura del indie chileno tras el boom iniciado en 2023 no
          depende principalmente de su absorción por la industria musical tradicional ni de la
          visibilidad algorítmica de las plataformas masivas, sino de la{' '}
          <strong>
            tensión productiva entre la sociabilidad digital de nicho y la apropiación territorial de
            espacios físicos periféricos
          </strong>
          . Solo en la medida en que las nuevas bandas preserven sus redes comunitarias de
          autogestión frente a la profesionalización del circuito, el movimiento evitará diluirse en
          una moda pasajera.
        </Paragraph>
      </Section>

      <Section>
        <SectionTitle>2. Enfoque interdisciplinario</SectionTitle>
        <Paragraph>
          Este trabajo cruza dos perspectivas para analizar el fenómeno más allá de lo puramente
          musical:
        </Paragraph>
        <List>
          <ListItem>
            <strong>Musicología y estudios sonoros:</strong> el retorno al formato banda, las
            estructuras extensas y la estética de catarsis (post-punk, math rock, shoegaze y emo)
            como respuesta generacional frente al predominio del solista urbano y del synth-pop
            luminoso de los 2000.
          </ListItem>
          <ListItem>
            <strong>Cultura digital y economía de plataformas:</strong> el rol de comunidades
            horizontales (Rate Your Music, Discord, medios independientes) como incubadoras de
            audiencia antes de la llegada de festivales masivos y sellos tradicionales.
          </ListItem>
        </List>
      </Section>

      <Section>
        <SectionTitle>3. Desarrollo del caso de estudio (2023–2026)</SectionTitle>
        <Paragraph>
          El caso de la llamada <em>Nueva Escena Chilena</em> ilustra cómo la autogestión funciona
          como infraestructura antes que como carencia. Tras los discos detonantes de 2023 (
          <em>Enola Gay</em> de Asia Menor, <em>Ahora o nunca</em> de Candelabro y{' '}
          <em>El día libre de Pólux</em> de Chini.png), agrupaciones que comenzaron tocando en
          casas, plazas y centros culturales como Rojas Magallanes o El Manduca lograron escalar
          hacia nuevos territorios: escenarios masivos como Lollapalooza y Fauna Primavera, circuitos
          regionales fuera de Santiago y giras internacionales por México y Perú.
        </Paragraph>
        <Paragraph>
          Este tránsito confirma que la comunidad precede al mercado: sellos emergentes como
          Registro Móvil, Fisura o JoyBoy Records operan bajo lógicas de colaboración cruzada y
          apoyo mutuo, replicando la estrategia de supervivencia que en los
          años 80 y fines de los 90 sostuvieron a Fusión, Combo Discos, Quemasucabeza y Algo Records.
        </Paragraph>
      </Section>

      <Section>
        <SectionTitle>4. Reflexión crítica</SectionTitle>
        <Paragraph>
          Si bien el salto a escenarios masivos y nuevos territorios legitima el trabajo de decenas
          de proyectos jóvenes, abre una paradoja central: la entrada a la industria exige ritmos de
          producción, giras y visibilidad que pueden tensionar la horizontalidad original de la
          escena. El futuro del indie chileno se juega en su capacidad de habitar esa contradicción
          sin perder su raíz autogestionada.
        </Paragraph>
      </Section>
    </Container >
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

const ImageCard = styled.div`
  padding: 8px;
  margin-bottom: 12px;
  border: 2px inset #dfdfdf;
  background-color: #ffffff;
`;

const StyledImg = styled.img`
  width: 100%;
  height: auto;
  max-height: 320px;
  object-fit: cover;
  display: block;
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

const Paragraph = styled.p`
  margin: 0 0 8px 0;
  &:last-child {
    margin-bottom: 0;
  }
`;

const List = styled.ul`
  display: block;
  list-style: disc;
  margin: 6px 0 0 0;
  padding-left: 20px;
`;

const ListItem = styled.li`
display: list - item;
margin - bottom: 6px;
  &: last - child {
  margin - bottom: 0;
}
`;

export default FuturoDelIndie;
