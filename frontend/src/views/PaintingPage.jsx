import React from "react";
import { Container } from "react-bootstrap";
import PaintingsCard from "../components/PaintingsCard"; 
import CustomHr from "../components/common/HR"; 
import PageTitle from "../components/common/PageTitle";
const PaintingsPage = () => {
    return (
        <>
        {/* <Title>Paintings</Title> */}
        <Container className="mt-5">
            {/* <hr></hr> */}
            <PageTitle>Paintings</PageTitle>
            <CustomHr></CustomHr>
            <PaintingsCard
                imageSrc="/images/image13.jpg"
                title="The Isle of the Dead (1880)"
                artist="Arnold Böcklin "
                description="The Isle of the Dead is a hauntingly atmospheric painting that depicts a small rowboat carrying a coffin toward a dark, isolated island. The island, surrounded by still waters, is covered with towering cypress trees, traditionally associated with mourning and cemeteries. A shrouded figure, possibly the ferryman Charon from Greek mythology, stands in the boat, intensifying the painting’s somber mood. Böcklin created five different versions of this painting between 1880 and 1886, each slightly varying in lighting, detail, and overall tone. The inspiration for the piece is believed to have come from Böcklin’s own grief after the loss of his child, making it deeply personal. The work’s dreamlike quality invites interpretations ranging from a journey to the afterlife to a metaphor for solitude and loss. The painting became widely popular in Europe and was even reproduced as prints that hung in homes and offices. Its eerie, melancholic atmosphere influenced writers like Vladimir Nabokov and composers such as Sergei Rachmaninoff, who created a symphonic poem based on it. The unsettling calm of the painting has led some to describe it as an image of “waiting,” as if the viewer is witnessing an inescapable fate. The work’s blend of Romanticism and Symbolism makes it a masterpiece of mood and emotion."
                location="Louvre Museum (Paris, France)"
            />
            <CustomHr></CustomHr>
            {/* <hr></hr> */}

            <PaintingsCard
                imageSrc="/images/image14.jpg"
                title="Christina’s World (1948)"
                artist="Andrew Wyeth"
                description="Christina’s World is an emotionally charged painting that depicts a woman lying in a vast field, gazing toward a distant farmhouse. The woman, Christina Olson, was a real person who suffered from a degenerative disease that left her unable to walk. Rather than using a wheelchair, she chose to crawl across the land, maintaining her independence despite her physical limitations. Wyeth’s use of muted earth tones and soft, yet precise brushwork, creates a sense of both beauty and isolation. The open field appears peaceful but also overwhelming, emphasizing Christina’s smallness in the vast landscape. Her twisted posture suggests effort, but her expression remains unreadable—leaving viewers to interpret whether she is hopeful, longing, or resigned. Unlike traditional portraits, the painting’s subject is seen from behind, making her identity feel mysterious. The farmhouse and barn in the distance are painted with great detail, yet they seem unreachable, reinforcing the painting’s underlying tension. Wyeth’s inspiration for the painting came from observing Christina’s resilience in her daily life. The work has been praised for its quiet yet profound commentary on perseverance, loneliness, and the human spirit. Despite its simplicity, Christina’s World is one of the most powerful and emotionally evocative paintings in American art."
                location="British Museum (London, United Kingdom)"
            />
            <CustomHr></CustomHr>
            <PaintingsCard 

                imageSrc="/images/image15.jpg"
                title="The Ninth Wave (1850)"
                artist="Ivan Aivazovsky"
                description = "The Ninth Wave is a breathtaking seascape painting that captures the terrifying power and beauty of the ocean. It depicts a group of shipwreck survivors clinging to the remains of a broken mast as massive waves crash around them. The title refers to a naval myth that claims the ninth wave is the largest and most powerful in a storm. Aivazovsky masterfully portrays the contrast between destruction and hope, with the warm, golden sunrise breaking through the stormy sky. The sea, though violent, is painted with a mesmerizing blend of deep blues, greens, and fiery oranges, adding an almost surreal quality to the scene. The survivors appear vulnerable yet determined, hinting at humanity’s struggle against nature’s forces. Aivazovsky was known for his ability to capture the movement of water with unmatched realism, making this painting one of his finest works. The light on the horizon symbolizes the possibility of salvation, despite the overwhelming odds. The painting is often interpreted as a metaphor for resilience and the human spirit’s ability to endure hardships. It has become one of Russia’s most celebrated artworks, demonstrating Aivazovsky’s mastery of marine art. Today, The Ninth Wave is housed in the State Russian Museum in St. Petersburg, where it continues to awe viewers with its dramatic intensity."
                location="Prado Museum (Madrid, Spain)"
            />
            <CustomHr></CustomHr>
        </Container>
    </>
    );
};

export default PaintingsPage;
