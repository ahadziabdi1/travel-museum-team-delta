import ExhibitionBlock from "../../components/exhibition/exhibitionBlock/ExhibitionBlock";
import exhibitionsData from "../../data/exhibitions";
import { Row, Col, Container } from "react-bootstrap";
import SearchBar from "../../components/common/searchBar/SearchBar";

const ExhibitionsPage = () => {
  return (
    <Container className="d-flex flex-column align-items-center justify-content-center">
      <Row className="justify-content-center mt-4 mb-0 w-100">
        <Col xs="auto" className="d-flex justify-content-center">
          <SearchBar />
        </Col>
      </Row>
      {exhibitionsData.map((exhibition) => (
        <ExhibitionBlock
          key={exhibition.exhibition_id}
          id={exhibition.exhibition_id}
          images={exhibition.images}
          name={exhibition.name}
          date={exhibition.start_date + " - " + exhibition.end_date}
          description={exhibition.description}
        />
      ))}
    </Container>
  );
};

export default ExhibitionsPage;