import React from "react";
import { Container } from "react-bootstrap";
import TitleText from "./common/SectionTitle";
import Description from "./common/Description";
import { aboutMuseum } from '../data/AboutMuseum';


const AboutMuseum  = () => {
    return (
        <Container className="headd p-3 border-bottom">
            <TitleText className="p-4"> About Museum </TitleText>
            <Description className="desc">
                {aboutMuseum[0].text}
            </Description>
        </Container>
    );

}

export default AboutMuseum;