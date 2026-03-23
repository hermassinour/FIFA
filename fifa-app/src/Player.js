import PropTypes from 'prop-types';
import Card from 'react-bootstrap/Card';
import ListGroup from 'react-bootstrap/ListGroup';

function Player({
  name,
  team,
  nationality,
  jerseyNumber,
  age,
  imageUrl,
  imagePosition,
}) {
  return (
    <Card
      style={{
        width: '18rem',
        border: 'none',
        borderRadius: '20px',
        overflow: 'hidden',
        boxShadow: '0 14px 30px rgba(0, 0, 0, 0.12)',
        background: 'linear-gradient(180deg, #ffffff 0%, #f5f7fa 100%)',
      }}
    >
      <Card.Img
        variant="top"
        src={imageUrl}
        alt={name}
        style={{
          height: '280px',
          objectFit: 'cover',
          objectPosition: imagePosition,
        }}
      />
      <Card.Body style={{ backgroundColor: '#0b1220', color: '#ffffff' }}>
        <Card.Title style={{ fontSize: '1.35rem', fontWeight: 700 }}>
          {name}
        </Card.Title>
        <Card.Text style={{ color: '#a7f3d0', marginBottom: 0 }}>
          {team}
        </Card.Text>
      </Card.Body>
      <ListGroup variant="flush">
        <ListGroup.Item>
          <strong>Nationality:</strong> {nationality}
        </ListGroup.Item>
        <ListGroup.Item>
          <strong>Jersey Number:</strong> {jerseyNumber}
        </ListGroup.Item>
        <ListGroup.Item>
          <strong>Age:</strong> {age}
        </ListGroup.Item>
      </ListGroup>
    </Card>
  );
}

Player.propTypes = {
  name: PropTypes.string,
  team: PropTypes.string,
  nationality: PropTypes.string,
  jerseyNumber: PropTypes.number,
  age: PropTypes.number,
  imageUrl: PropTypes.string,
  imagePosition: PropTypes.string,
};

Player.defaultProps = {
  name: 'Unknown Player',
  team: 'Unknown Team',
  nationality: 'Unknown Nationality',
  jerseyNumber: 0,
  age: 0,
  imageUrl:
    'https://via.placeholder.com/400x280.png?text=FIFA+Player',
  imagePosition: 'center',
};

export default Player;
