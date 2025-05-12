import React, { useState } from "react";
import IconImage from "@/components/common/IconImage/IconImage";
import { Container, Row, Col, Card } from "react-bootstrap";
import Title from "@/components/common/title/Title";
import CustomMapAll from "@/components/googleMaps/CustomMapAll";
import ContactForm from "@/components/common/contactForm/ContactForm";

const ContactSection = () => {
    const faqData = [
        {
            question: "Where is museum located?",
            answer: "Our museum has multiple locations throughout the country, each offering a unique experience based on regional history, art, and cultural heritage. The main branch is situated in Zlatna Dolina, 71000 Sarajevo, nestled in the heart of the city’s cultural district. For detailed directions, parking availability, and nearby attractions, we recommend visiting our 'Museums' tab where each location is listed with interactive maps and opening hours."
        },
        {
            question: "How can I buy tickets?",
            answer: "You can purchase tickets in several convenient ways. The fastest option is through our official website, where you can choose between single-day admission, group packages, or special exhibition access. We accept most major credit cards and e-wallets. Alternatively, tickets are available at the museum entrance, although we suggest arriving early during weekends and holidays due to higher visitor volume. For schools or corporate bookings, please reach out to us through the Contact page."
        },
        {
            question: "Are guided tours available?",
            answer: "Yes, we offer professionally guided tours that cater to various interests and age groups. These tours run every day at 10:00 AM and 2:00 PM and are led by experienced curators who provide deep insights into the exhibits, historical context, and behind-the-scenes stories. We also offer audio guides in multiple languages and special themed tours during holidays and events. Booking in advance is recommended, especially for larger groups or during peak seasons."
        },
        {
            question: "Can I volunteer or donate?",
            answer: "Absolutely! We are always welcoming individuals who are passionate about history, culture, and education to join our growing team of volunteers. Whether you can commit a few hours a week or wish to contribute to special events, your help is greatly valued. Additionally, donations play a vital role in preserving our exhibits and supporting educational programs for schools and underprivileged communities. Visit the 'Support Us' section to learn how you can contribute financially, donate artifacts, or become a patron of the museum."
        }
    ];

    const [openIndex, setOpenIndex] = useState(null);

    const toggleCard = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <>
            <Container fluid className="bg-white py-5 border-top">
                <Row className="text-center mb-5">
                    <Col>
                        <Title className="custTitle fw-bold fs-1">Get In Touch!</Title>
                        <Card.Text className="text-muted fs-4 px-3 px-md-5">
                            Whether you're planning your next cultural adventure or simply curious about our collections, we're here to help. Reach out to us with any questions about exhibitions, tours, or museum experiences.
                        </Card.Text>
                    </Col>
                </Row>

                <Row className="gx-5 gy-4 justify-content-center">
                    <Col xs={12} md={6} lg={3}>
                        <Card className="text-center h-100 p-3 shadow-lg rounded-4">
                            <Card.Title className="fs-1 text-dark">
                                <IconImage iconClass="geo-alt-fill" />
                            </Card.Title>

                            <Card.Text className="fs-5 text-muted mt-3">
                                Zlatna Dolina, 71000 Sarajevo
                            </Card.Text>
                        </Card>
                    </Col>

                    <Col xs={12} md={6} lg={3}>
                        <Card className="text-center h-100 p-3 shadow-lg rounded-4">
                            <Card.Title className="fs-1 text-dark">
                                <IconImage iconClass="envelope" />
                            </Card.Title>
                            <Card.Text className="fs-5 text-muted mt-3">
                                teamdelta@gmail.com
                            </Card.Text>
                        </Card>
                    </Col>

                    <Col xs={12} md={6} lg={3}>
                        <Card className="text-center h-100 p-3 shadow-lg rounded-4">
                            <Card.Title className="fs-1 text-dark">
                                <IconImage iconClass="telephone" />
                            </Card.Title>
                            <Card.Text className="fs-5 text-muted mt-3">
                                +225 883
                            </Card.Text>
                        </Card>
                    </Col>
                </Row>
            </Container>

            <div className="text-white py-5">
                <Row className="justify-content-center text-center">
                    <Col xs={12} md={10} lg={7}>
                        <Title className="custTitle fw-bold fs-1 text-center mb-6 pb-4">
                            Frequently Asked Questions
                        </Title>

                        {faqData.map((item, index) => (
                            <Card key={index} className="mb-5 shadow-lg rounded-4">
                                <Card.Header
                                    onClick={() => toggleCard(index)}
                                    className="position-relative p-3 p-sm-4 faq-toggle d-flex align-items-center faq-header"
                                >
                                    <Card.Text className="fw-bold text-dark mb-0 flex-grow-1 text-start faq-question">
                                        {item.question}
                                    </Card.Text>
                                    <Card.Text className="text-dark ps-2 ps-sm-3 mb-0 faq-toggle-icon">
                                        {openIndex === index ? "−" : "+"}
                                    </Card.Text>
                                </Card.Header>

                                <div className={`faq-collapse-wrapper ${openIndex === index ? "open" : ""}`}>
                                    <Card.Body className="text-muted fs-5 px-4 pb-4 justify-text faq-answer">
                                        {item.answer}
                                    </Card.Body>
                                </div>
                            </Card>
                        ))}
                    </Col>
                </Row>
            </div>

            <div className="text-white py-5 border backgroundCustom">
                <Container>
                    <Row className="text-center mb-5">
                        <Col>
                            <Title className="custTitle fs-1 p-1">Still didn't get your answer? Hit us up!</Title>
                            <Card.Text className="fs-4 text-muted">
                                Stay updated with the latest news, events, and product launches. Subscribe to our newsletter for weekly updates.
                            </Card.Text>
                        </Col>
                    </Row>

                    <ContactForm />
                </Container>
            </div>

            <div>
                <CustomMapAll />
            </div>
        </>
    );
};

export default ContactSection;
