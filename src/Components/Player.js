import Card from 'react-bootstrap/Card';

const Player=({el})=>{
    return(
        <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" style={{width: '287px', height: '200px'}} src={el.Image} />
      <Card.Body>
        <Card.Title>{el.name}</Card.Title>
        <Card.Text>
          Team : {el.team}
          <br/>
          Nationality : {el.nationality}
          <br/>
          Age : {el.age}
          <br/>
          Jersey Number : {el.jerseyNumber}
        </Card.Text>       
      </Card.Body>
    </Card>
    )
}

export default Player