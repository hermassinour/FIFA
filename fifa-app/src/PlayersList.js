import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Player from './Player';
import players from './players';

function PlayersList() {
  return (
    <Container>
      <Row className="g-4 justify-content-center">
        {players.map((player) => (
          <Col
            key={`${player.name}-${player.jerseyNumber}`}
            xs={12}
            sm={6}
            lg={3}
            className="d-flex justify-content-center"
          >
            <Player {...player} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default PlayersList;
