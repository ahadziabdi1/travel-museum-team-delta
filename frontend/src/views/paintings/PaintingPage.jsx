import React from "react";
import { Container } from "react-bootstrap";
import PaintingsCard from "@/components/paintings/PaintingsCard";
import CustomHr from "@/components/common/HR";
import PageTitle from "@/components/common/PageTitle";
import image1 from "@/assets/images/image13.jpg";
import image2 from "@/assets/images/image14.jpg";
import image3 from "@/assets/images/image15.jpg";

const PaintingsPage = () => {
    // Array of paintings
    const paintings = [
        {
            imageSrc: image1,
            title: "The Isle of the Dead (1880)",
            artist: "Arnold Böcklin",
            description: "The Isle of the Dead is a hauntingly atmospheric painting that depicts a small rowboat carrying a coffin toward a dark, isolated island...",
            location: "Louvre Museum (Paris, France)"
        },
        {
            imageSrc: image2,
            title: "Christina’s World (1948)",
            artist: "Andrew Wyeth",
            description: "Christina’s World is an emotionally charged painting that depicts a woman lying in a vast field, gazing toward a distant farmhouse...",
            location: "British Museum (London, United Kingdom)"
        },
        {
            imageSrc: image3,
            title: "The Ninth Wave (1850)",
            artist: "Ivan Aivazovsky",
            description: "The Ninth Wave is a breathtaking seascape painting that captures the terrifying power and beauty of the ocean...",
            location: "Prado Museum (Madrid, Spain)"
        },
        {
            imageSrc: image3,
            title: "The Ninth Wave (1850)",
            artist: "Ivan Aivazovsky",
            description: "The Ninth Wave is a breathtaking seascape painting that captures the terrifying power and beauty of the ocean...",
            location: "Prado Museum (Madrid, Spain)"
        },{
            imageSrc: image1,
            title: "The Isle of the Dead (1880)",
            artist: "Arnold Böcklin",
            description: "The Isle of the Dead is a hauntingly atmospheric painting that depicts a small rowboat carrying a coffin toward a dark, isolated island...",
            location: "Louvre Museum (Paris, France)"
        },

        {
            imageSrc: image3,
            title: "The Ninth Wave (1850)",
            artist: "Ivan Aivazovsky",
            description: "The Ninth Wave is a breathtaking seascape painting that captures the terrifying power and beauty of the ocean...",
            location: "Prado Museum (Madrid, Spain)"
        }
    ];

    // Apply "multiple" class if there are 9 or more paintings
    const containerClass = paintings.length >= 9 ? "paintings-container multiple" : "paintings-container";

    return (
        <>
            <Container className="mt-5">
                <PageTitle>Paintings</PageTitle>
                <CustomHr /> 
            </Container>
            <Container className={`mt-5 ${containerClass}`}>
                {/* <PageTitle>Paintings</PageTitle> */}
                {/* <CustomHr /> */}
                {paintings.map((painting, index) => (
                    <PaintingsCard key={index} {...painting} />
                ))}
                <CustomHr />
            </Container>
        </>
    );
};

export default PaintingsPage;
