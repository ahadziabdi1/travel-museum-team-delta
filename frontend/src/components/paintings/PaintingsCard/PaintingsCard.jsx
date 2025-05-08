import { Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useSearchParams } from 'react-router-dom';

const PaintingsCard = ({ paintingPic_url, painting_title, painting_id }) => {
  const [searchParams] = useSearchParams();
  const currentPage = searchParams.get('page') || 1;

  return (
    <>
      <Card className="painting_card border-0 shadow-sm">
        <div className="painting_card_inner">
          <Card.Img src={paintingPic_url} className="img-fluid painting_picture" />
          <Card.Body className="text-center">
            <Card.Title className="painting_title">{painting_title}</Card.Title>
          </Card.Body>
          <div className="overlay">
            <Link to={`/paintings/${painting_id}?fromPage=${currentPage}`}>
              <Button variant="dark" className="view-details-btn">View Details</Button>
            </Link>
          </div>
        </div>
      </Card>
    </>
  );
};

export default PaintingsCard;
