import { Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom"; // Import Link for routing

const PaintingsCard = ({ imageSrc, title, id }) => {
  return (
    <>
      <Card className="painting_card border-0 shadow-sm">
        <div className="painting_card_inner">
          <Card.Img src={imageSrc} className="img-fluid painting_picture" />
          <Card.Body className="text-center">
            <Card.Title className="painting_title">{title}</Card.Title>
          </Card.Body>
          <div className="overlay">
            <Link to={`/paintings/${id}`}>
              <Button variant="dark" className="view-details-btn">View Details</Button>
            </Link>
          </div>
        </div>
      </Card>
    </>
  );
};

export default PaintingsCard;
