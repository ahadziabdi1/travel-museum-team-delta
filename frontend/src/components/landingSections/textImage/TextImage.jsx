import { Col, Image, Row } from 'react-bootstrap';
import textImageData from '../../../data/TextImage';
import TitleText from '../../common/sectionTitle/SectionTitle';
import Description from '../../common/description/Description';
const TextImage = () => {
  return (
    <div className="text-image-section-wrapper">
      {textImageData.map((item, index) => (
        <Row key={item.id}>
          {index === 1 ? (
            <>
              <Col md={6} className="d-flex justify-content-center p-0">
                <Image
                  src={item.imageSrc}
                  alt="team"
                  className="full-image"
                />
              </Col>
              <Col md={6} className="d-flex align-items-center justify-content-center p-4">
                <div className="text-left">
                  <TitleText className="mb-3 text-center">{item.heading}</TitleText>
                  <Description className="text-justify-custom ps-4 pe-4">{item.description}</Description>
                </div>
              </Col>
            </>
          ) : (
            <>
              <Col md={6} className="d-flex align-items-center justify-content-center p-4">
                <div className="text-right">
                  <TitleText className="mb-3 text-center">{item.heading}</TitleText>
                  <Description className="text-justify-custom ps-4 pe-4">{item.description}</Description>
                </div>
              </Col>
              <Col md={6} className="d-flex justify-content-center p-0">
                <Image
                  src={item.imageSrc}
                  alt="team"
                  className="full-image"
                />
              </Col>
            </>
          )}
        </Row>
      ))}
    </div>
  );
};
export default TextImage;