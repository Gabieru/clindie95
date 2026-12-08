import { styled } from 'styled-components';

const Creditos = () => {
  return (
    <Container>
      <Title>leeme.txt — Créditos del proyecto</Title>

      <NotepadBox>
        <Line>  PROYECTO FINAL · MÚSICAS LATINOAMERICANAS</Line>
        <Spacer />
        <Line>
          <strong>Autor:</strong> Gabriel Sandoval Salazar
        </Line>
        <Line>
          <strong>Ramo:</strong> Músicas Latinoamericanas
        </Line>
        <Line>
          <strong>Docente:</strong> Matías Hermosilla
        </Line>
        <Line>
          <strong>Carrera:</strong> Licenciatura en Ingeniería en Ciencia de la Computación
        </Line>
        <Spacer />
        <Line>
          <strong>Notas personales:</strong>
        </Line>
        <Line>
          Este proyecto se hizo investigando sobre música independiente por amor a la misma, ya que
          ha sido un pilar fundamental en toda mi vida. Agradecer al profesor por el gran curso que
          presentó, a las bandas mencionadas en la aplicación por acompañarme en gran parte de mi
          camino, a @gatochico en GitHub por la base original del proyecto y a quien haya accedido a
          la página. De corazón para el indie chileno.
        </Line>
      </NotepadBox>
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
  margin: 0 0 10px 0;
  font-size: 15px;
  font-weight: bold;
`;

const NotepadBox = styled.div`
  display: block;
  padding: 14px;
  border: 2px inset #dfdfdf;
  background-color: #ffffff;
  font-family: 'Courier New', Courier, monospace;
  font-size: 13px;
`;

const Line = styled.div`
  margin-bottom: 4px;
`;

const Spacer = styled.div`
  height: 10px;
`;

export default Creditos;
