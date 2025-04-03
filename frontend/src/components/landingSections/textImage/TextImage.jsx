import { Col, Container, Image, Row } from 'react-bootstrap';
import TitleText from '../components/common/SectionTitle';
import Description from '../components/common/Description';
import textImageData from '../data/TextImage'; 

function TextImage() {
    return (
        <Container className="my-5 px-3 section-card">
            {textImageData.map((item) => (
                <Row key={item.id} className="row-item align-items-center">
                    {item.imagePosition === "left" ? (
                        <>
                            <Col xs={12} md={6} className="mb-3 mb-md-0">
                                <Image src={item.imageSrc} className="img-fluid rounded border w-100" alt={item.heading} />
                            </Col>
                            <Col xs={12} md={6}>
                                <TitleText className="heading-edit">{item.heading}</TitleText>
                                {item.description && (
                                    <Description className="description-edit text-muted mt-2 p-2 p-md-3">
                                        {item.description}
                                    </Description>
                                )}
                            </Col>
                        </>
                    ) : (
                        <>
                            <Col xs={12} md={6}>
                                <TitleText className="heading-edit">{item.heading}</TitleText>
                                {item.description && (
                                    <Description className="description-edit text-muted mt-2 p-2 p-md-3">
                                        {item.description}
                                    </Description>
                                )}
                            </Col>
                            <Col xs={12} md={6} className="mt-3 mt-md-0">
                                <Image src={item.imageSrc} className="img-fluid rounded border w-100" alt={item.heading} />
                            </Col>
                        </>
                    )}
                </Row>
            ))}
        </Container>
    );
}

export default TextImage;
