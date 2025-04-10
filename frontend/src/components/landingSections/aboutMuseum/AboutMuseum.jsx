import React from "react";
import TitleText from "../../common/sectionTitle/SectionTitle";
import Description from "../../common/description/Description";
import { aboutMuseum } from '../../../data/AboutMuseum';


const AboutMuseum = () => {
    return (
        <div className="ms-5 me-5 pt-5 pb-5">
            <TitleText className="headCustom p-4 text-center"> About Museum </TitleText>
            <Description>
                {aboutMuseum[0].text}
            </Description>
        </div>
    );

}

export default AboutMuseum;