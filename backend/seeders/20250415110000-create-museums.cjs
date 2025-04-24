'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('museums', [
      {
        museum_name: 'Galaxy SOHO Museum',
        museum_location: 'Beijing, China',
        website: 'https://www.chinahighlights.com/beijing/attraction/galaxy-soho.htm',
        contact: '+86 10 5957 2800',
        museum_description: 'Galaxy SOHO, located in the heart of Beijing, is a massive mixed-use development featuring four continuous domed structures. These interconnected volumes form a seamless and flowing architectural language, with soft curves and elliptical forms that contrast the city’s traditionally rectilinear planning. Designed to reflect the dynamism of 21st-century urban life, Galaxy SOHO integrates retail, office, and public spaces. The design draws inspiration from traditional Chinese courtyards but transforms them using advanced parametric design and smooth white aluminum and glass surfaces. The result is an ultra-modern structure that captures movement and openness, serving both aesthetic and functional purposes. The complex is a commercial and cultural symbol of Beijing’s architectural evolution.These interconnected volumes form a seamless and flowing architectural language, with soft curves and elliptical forms that contrast the city’s traditionally rectilinear planning. Designed to reflect the dynamism of 21st-century urban life, Galaxy SOHO integrates retail, office, and public spaces. The design draws inspiration from traditional Chinese courtyards but transforms them using advanced parametric design and smooth white aluminum and glass surfaces. The result is an ultra-modern structure that captures movement and openness, serving both aesthetic and functional purposes. The complex is a commercial and cultural symbol of Beijing’s architectural evolution.',
        latitude: 48.8606,
        longitude: 2.3376,
        createdAt: new Date(),
        updatedAt: new Date(),
        museumPic_url: 'https://media.cnn.com/api/v1/images/stellar/prod/171117113620-zaha-hadid-book-homepage-tease.jpg?q=w_1600,h_900,x_0,y_0,c_fill'
      },
      {
        museum_name: 'Heydar Aliyev Center Museum',
        museum_location: 'Baku, Azerbaijan',
        website: 'https://heydaraliyevcenter.az',
        contact: '+994 12 505 6013',
        museum_description: 'Heydar Aliyev Center is a standalone cultural institution that redefines form and structure. Located in Baku, Azerbaijan, the building is known for its fluid, undulating surface that rises naturally from the ground and curves into itself. This bold design rejects the rigidity of Soviet-era structures in favor of a more organic and symbolic language. The building houses a museum, exhibition halls, and conference centers, all nested within its flowing interior. The continuous skin of the structure is made possible through cutting-edge construction techniques and digital modeling. The center is more than a building—it is a statement of national identity and a celebration of modern architecture’s artistic potential.Located in Baku, Azerbaijan, the building is known for its fluid, undulating surface that rises naturally from the ground and curves into itself. This bold design rejects the rigidity of Soviet-era structures in favor of a more organic and symbolic language. The building houses a museum, exhibition halls, and conference centers, all nested within its flowing interior. The continuous skin of the structure is made possible through cutting-edge construction techniques and digital modeling. The center is more than a building—it is a statement of national identity and a celebration of modern architecture’s artistic potential',
        latitude: 40.7794,
        longitude: -73.9632,
        createdAt: new Date(),
        updatedAt: new Date(),
        museumPic_url: 'https://static.dezeen.com/uploads/2016/04/zaha-hadid-key-architecture-projects-photography-hufton-crow_dezeen_1568_12a.jpg'
      },
      {
        museum_name: 'Milwaukee Art Museum',
        museum_location: 'Wisconsin, USA',
        website: 'https://mam.org',
        contact: '+1 414-224-3200',
        museum_description: 'The Milwaukee Art Museum is one of the most visually striking cultural institutions in the United States, located on the shores of Lake Michigan. Its most iconic feature is the Quadracci Pavilion, designed by Spanish architect Santiago Calatrava. Opened in 2001, the pavilion is recognized worldwide for its futuristic, sculptural design that includes a movable, wing-like brise soleil. These “wings” open and close depending on the time of day and weather, resembling a bird in flight and making the building itself a dynamic piece of art. The museum’s architecture blends seamlessly with the lakefront environment, offering panoramic views and a grand pedestrian bridge that welcomes visitors with a sense of motion and openness. Inside, the museum houses a collection of over 30,000 works of art, including American decorative arts, German Expressionism, folk art, Haitian art, and one of the nation’s finest collections of Georgia O’Keeffe paintings.located on the shores of Lake Michigan. Its most iconic feature is the Quadracci Pavilion, designed by Spanish architect Santiago Calatrava. Opened in 2001, the pavilion is recognized worldwide for its futuristic, sculptural design that includes a movable, wing-like brise soleil. These “wings” open and close depending on the time of day and weather, resembling a bird in flight and making the building itself a dynamic piece of art. The museum’s architecture blends seamlessly with the lakefront environment, offering panoramic views and a grand pedestrian bridge that welcomes visitors with a sense of motion and openness. Inside, the museum houses a collection of over 30,000 works of art, including American decorative arts, German Expressionism, folk art, Haitian art, and one of the nation’s finest collections of Georgia O’Keeffe paintings.',
        latitude: 51.5194,
        longitude: -0.1270,
        createdAt: new Date(),
        updatedAt: new Date(),
        museumPic_url: 'https://res.cloudinary.com/simpleview/image/upload/v1685554963/clients/milwaukee/VM_MilwaukeeArtMuseum_Exterior_264401e6-438f-4fae-b244-62c31e826ac3.jpg'
      },
      {
        museum_name: 'Daum Museum of Contemporary Art',
        museum_location: 'Missouri, USA',
        website: 'https://www.daummuseum.org',
        contact: '+1 660-530-5888',
        museum_description: 'The Daum Museum of Contemporary Art is a cultural gem located on the campus of State Fair Community College in Sedalia, Missouri. Opened in 2002, the museum features a striking modernist building with clean architectural lines, large glass windows, and a serene landscaped setting. The facility is named after Dr. Harold F. Daum, a local physician and passionate art collector whose private collection laid the foundation for the museum’s holdings. The museum houses more than 1,500 works of art, primarily focused on post-1960 American contemporary art. Its collection includes paintings, sculptures, photographs, ceramics, and prints by both established and emerging artists. Notable figures in the collection include Andy Warhol, Dale Chihuly, and Helen Frankenthaler. The Daum Museum regularly hosts rotating exhibitions that feature regional, national, and international artists, providing the public with dynamic and engaging art experiences throughout the year.located on the campus of State Fair Community College in Sedalia, Missouri. Opened in 2002, the museum features a striking modernist building with clean architectural lines, large glass windows, and a serene landscaped setting. The facility is named after Dr. Harold F. Daum, a local physician and passionate art collector whose private collection laid the foundation for the museum’s holdings. The museum houses more than 1,500 works of art, primarily focused on post-1960 American contemporary art. Its collection includes paintings, sculptures, photographs, ceramics, and prints by both established and emerging artists. Notable figures in the collection include Andy Warhol, Dale Chihuly, and Helen Frankenthaler. The Daum Museum regularly hosts rotating exhibitions that feature regional, national, and international artists, providing the public with dynamic and engaging art experiences throughout the year.',
        latitude: 52.3599,
        longitude: 4.8852,
        createdAt: new Date(),
        updatedAt: new Date(),
        museumPic_url: 'https://www.daummuseum.org/wp-content/uploads/2014/10/daum-outside-slider.jpg'
      },
      {
        museum_name: 'Tennessee State Museum',
        museum_location: 'Tennessee, USA',
        website: 'https://tnmuseum.org',
        contact: '+1 615-741-2692',
        museum_description: 'The Tennessee State Museum is a state-of-the-art facility located on the Bicentennial Capitol Mall in Nashville, Tennessee. Opened in 2018, this new museum building spans over 137,000 square feet and includes permanent and temporary exhibition spaces, a digital learning center, a childrens gallery, and a two-story Grand Hall. Designed with classical architectural influences and modern amenities, the building integrates natural light, limestone, and water features to create a welcoming civic space. The museum provides a comprehensive overview of Tennessee’s history—from its natural environment and Indigenous cultures to Civil War heritage, civil rights movements, and modern developments. Its collections include thousands of artifacts, artworks, and historical documents that tell the story of the state’s diverse people and events.',
        latitude: 43.7687,
        longitude: 11.2559,
        createdAt: new Date(),
        updatedAt: new Date(),
        museumPic_url: 'https://hga.com/wp-content/uploads/2020/06/Tennessee-State-Museum-exterior-01.jpg'
      },
      {
        museum_name: 'Uffizi Gallery Museum',
        museum_location: 'Florence, Italy',
        website: 'https://www.uffizi.it',
        contact: '+39 055 238 8651',
        museum_description: 'The Uffizi Gallery is a renowned art museum situated in the heart of Florence, Italy, and is one of the oldest and most prestigious museums in Europe. Housed in a 16th-century building designed by Giorgio Vasari, the Uffizi was originally commissioned by Cosimo I deMedici to serve as offices (uffizi) for Florentine magistrates. It was later transformed into a museum to showcase the vast and extraordinary art collection amassed by the Medici family. Today, the Uffizi is best known for its unmatched collection of Renaissance art, featuring works by iconic masters such as Botticelli, Leonardo da Vinci, Michelangelo, Raphael, Caravaggio, and Titian. Among its most treasured pieces are Botticelli’s The Birth of Venus and Primavera, which attract millions of visitors each year.Italy, and is one of the oldest and most prestigious museums in Europe. Housed in a 16th-century building designed by Giorgio Vasari, the Uffizi was originally commissioned by Cosimo I deMedici to serve as offices (uffizi) for Florentine magistrates. It was later transformed into a museum to showcase the vast and extraordinary art collection amassed by the Medici family. Today, the Uffizi is best known for its unmatched collection of Renaissance art, featuring works by iconic masters such as Botticelli, Leonardo da Vinci, Michelangelo, Raphael, Caravaggio, and Titian. Among its most treasured pieces are Botticelli’s The Birth of Venus and Primavera, which attract millions of visitors each year.',
        latitude: 40.7614,
        longitude: -73.9776,
        createdAt: new Date(),
        updatedAt: new Date(),
        museumPic_url: 'https://media.cntraveler.com/photos/5c421f204b27de229775c27d/16:9/w_2560,c_limit/GettyImages-511081519.jpg'
      },
      {
        museum_name: 'Rijksmuseum',
        museum_location: 'Amsterdam, Netherlands',
        website: 'https://www.rijksmuseum.nl',
        contact: '+31 20 674 7000',
        museum_description: 'The Rijksmuseum is the national museum of the Netherlands and one of the world’s premier art institutions. Located in the Museumplein district of Amsterdam, it is housed in a grand Neo-Gothic building designed by architect Pierre Cuypers and originally opened in 1885. The building itself is an architectural marvel, blending ornate 19th-century design with modern amenities and expansive gallery spaces. The museum is best known for its unparalleled collection of Dutch Golden Age masterpieces, including iconic works by Rembrandt van Rijn, Johannes Vermeer, Frans Hals, and Jan Steen. Among its most famous pieces is Rembrandt’s The Night Watch, which is displayed in a dedicated hall with carefully curated lighting and space.Beyond its 17th-century treasures, the Rijksmuseum holds a vast and diverse collection of art and historical objects, ranging from medieval sculpture to Asian art, fashion, prints, weaponry, and even Delftware ceramics. It houses over one million artifacts, with more than 8,000 on permanent display.',
        latitude: 51.5074,
        longitude: -0.1278,
        createdAt: new Date(),
        updatedAt: new Date(),
        museumPic_url: 'https://amsterdamcanalcruises.nl/wp-content/uploads/2021/01/Rijksmuseum3_1330x454.jpg'
      },
      {
        museum_name: 'The British Museum',
        museum_location: 'London, UK',
        website: 'https://www.britishmuseum.org',
        contact: '+44 20 7323 8299',
        museum_description: 'The British Museum is one of the most iconic and widely visited museums in the world, located in the Bloomsbury district of London. Founded in 1753, the museum was the first national public museum in the world and has since grown into a global center for historical and cultural preservation. Its imposing Greek Revival façade, with tall Ionic columns and a grand pediment, reflects its status as a temple of knowledge and human achievement. The museum houses a collection of over eight million works spanning thousands of years of history, from prehistoric times to the present day. It is particularly known for its vast assemblage of artifacts from ancient civilizations, including the Rosetta Stone, the Elgin Marbles (Parthenon Sculptures), the Egyptian mummies, and the Assyrian winged bulls.',
        latitude: 52.5200,
        longitude: 13.4050,
        createdAt: new Date(),
        updatedAt: new Date(),
        museumPic_url: 'https://media.timeout.com/images/106197993/750/422/image.jpg'
      },
      {
        museum_name: 'The Metropolitan Museum of Art',
        museum_location: 'New York, USA',
        website: 'https://www.metmuseum.org',
        contact: '+1 212-535-7710',
        museum_description: 'The Metropolitan Museum of Art, widely known as The Met, is a global cultural landmark situated along Fifth Avenue on the eastern edge of Central Park in New York City. Founded in 1870, it is the largest art museum in the United States and among the most visited museums in the world.The museums main building, often called the Met Fifth Avenue, is an architectural marvel with its grand Beaux-Arts façade, monumental entrance stairs, and towering Corinthian columns. The Met’s vast collection spans over 5,000 years of human history and includes more than two million works of art. Visitors can explore galleries devoted to ancient Egypt, classical antiquity, European masters, Islamic art, African and Oceanic cultures, and modern and contemporary pieces. Among the Met’s most famous treasures are the Temple of Dendur, the Vincent van Gogh collection, arms and armor displays, and the Costume Institute, which hosts the annual Met Gala. The museum is also known for its rooftop garden, educational programming, and musical performances.',
        latitude: 35.6895,
        longitude: 139.6917,
        createdAt: new Date(),
        updatedAt: new Date(),
        museumPic_url: 'https://cdn.sanity.io/images/cctd4ker/production/c47d68fbeb2ac1df1c97065fc4c9576314114ac2-2100x1150.jpg?rect=539,36,1011,1074&w=3840&q=75&fit=clip&auto=format'
      },
      {
        museum_name: 'The Louvre',
        museum_location: 'Paris, France',
        website: 'https://www.louvre.fr',
        contact: '+33 1 40 20 50 50',
        museum_description: 'The Louvre Museum in Paris is the world’s largest and most visited art museum, as well as a historic monument that sits on the right bank of the River Seine. Originally built as a royal palace in the 12th century, the building was transformed into a public museum during the French Revolution in 1793. Today, the Louvre stands as a universal symbol of art, culture, and human creativity.The museum’s most iconic architectural feature is its modern glass pyramid, completed in 1989 by Chinese-American architect I. M. Pei. This striking contrast between classical and modern design serves as the museum’s main entrance and is a globally recognized landmark.The Louvre’s vast collection spans over 9,000 years of history and includes more than 480,000 works of art. It is especially known for its masterpieces such as Leonardo da Vinci’s Mona Lisa, the ancient Greek sculpture Venus de Milo, and Eugène Delacroix’s Liberty Leading the People. The museum covers a wide range of civilizations including ancient Egyptian, Mesopotamian, Greek, Roman, Islamic, and European art.',
        latitude: 37.7749,
        longitude: -122.4194,
        createdAt: new Date(),
        updatedAt: new Date(),
        museumPic_url: 'https://cdn.craft.cloud/101e4579-0e19-46b6-95c6-7eb27e4afc41/assets/uploads/pois/louvre-102840_640.webp?width=1600&height=800&quality=90&fit=contain&s=AJWm7WozJKy0v6V7l17ISlfSTyhoyNeF0wzJmcaAO04'
      }
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('museums', null, {});
  }
};
