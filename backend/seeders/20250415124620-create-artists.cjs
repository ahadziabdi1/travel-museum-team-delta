'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('artists', [
      {
        user_id: 2,
        artist_name: 'Claude Monet',
        birth_year: 1840,
        death_year: 1926,
        nationality: 'French',
        biography: 'Founder of French Impressionist painting.',
        artistPic_url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Claude_Monet_1899_Nadar_crop.jpg/250px-Claude_Monet_1899_Nadar_crop.jpg',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 2,
        artist_name: 'Paul Cézanne',
        birth_year: 1839,
        death_year: 1906,
        nationality: 'French',
        biography: 'Post-Impressionist whose work laid foundations for modern art.',
        artistPic_url: 'https://www.paulcezanne.org/assets/img/paul-cezanne-photo.jpg',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 2,
        artist_name: 'Berthe Morisot',
        birth_year: 1841,
        death_year: 1895,
        nationality: 'French',
        biography: 'Prominent female Impressionist known for intimate domestic scenes.',
        artistPic_url: 'https://uploads8.wikiart.org/temp/49a6a22d-5684-46ce-be8c-abdbccb8ad91.jpg!Portrait.jpg',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 3,
        artist_name: 'Jackson Pollock',
        birth_year: 1912,
        death_year: 1956,
        nationality: 'American',
        biography: 'Known for abstract expressionism and drip painting.',
        artistPic_url: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Jackson_Pollock%27s_passport_%28cropped%29.jpg',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 3,
        artist_name: 'Georgia O’Keeffe',
        birth_year: 1887,
        death_year: 1986,
        nationality: 'American',
        biography: 'Mother of American modernism.',
        artistPic_url: 'https://www.georgiaokeeffe.net/assets/img/georgia-okeeffe.jpg',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 3,
        artist_name: 'Willem de Kooning',
        birth_year: 1904,
        death_year: 1997,
        nationality: 'Dutch-American',
        biography: 'Key figure in abstract expressionism, known for dynamic brushwork.',
        artistPic_url: 'https://media.villagepreservation.org/wp-content/uploads/2018/04/15091505/de-koon-lead-photo.jpg',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 3,
        artist_name: 'Lee Krasner',
        birth_year: 1908,
        death_year: 1984,
        nationality: 'American',
        biography: 'Abstract expressionist and influential figure in postwar American art.',
        artistPic_url: 'https://i.guim.co.uk/img/media/940eb57ce81a8d68119cd1ee74a3fa2f15538afa/64_91_2247_3144/master/2247.jpg?width=700&quality=85&auto=format&fit=max&s=c9dc1febf2d5e0471eec15e4824958ee',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 3,
        artist_name: 'Joan Mitchell',
        birth_year: 1925,
        death_year: 1992,
        nationality: 'American',
        biography: 'Known for large, gestural abstract paintings.',
        artistPic_url: 'https://nmwa.org/wp-content/uploads/2020/01/Mitchell-Joan.jpg',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 4,
        artist_name: 'Rembrandt van Rijn',
        birth_year: 1606,
        death_year: 1669,
        nationality: 'Dutch',
        biography: 'Master of light and shadow, known for self-portraits and The Night Watch.',
        artistPic_url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bd/Rembrandt_van_Rijn_-_Self-Portrait_-_Google_Art_Project.jpg/250px-Rembrandt_van_Rijn_-_Self-Portrait_-_Google_Art_Project.jpg',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 4,
        artist_name: 'Johannes Vermeer',
        birth_year: 1632,
        death_year: 1675,
        nationality: 'Dutch',
        biography: 'Celebrated for tranquil domestic scenes and masterful use of light.',
        artistPic_url: 'https://www.mauritshuis.nl/media/rgxggmkv/vermeer-meisje-met-de-parel-mh670-mauritshuis-den-haag.jpg?rxy=0.47243107769423559,0.44178550792733645&width=1200&height=0&quality=70&v=1d893b6016a3c20',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 4,
        artist_name: 'Vincent van Gogh',
        birth_year: 1853,
        death_year: 1890,
        nationality: 'Dutch',
        biography: 'Post-impressionist known for emotional honesty and bold color.',
        artistPic_url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Vincent_van_Gogh_-_Self-Portrait_-_Google_Art_Project_%28454045%29.jpg/250px-Vincent_van_Gogh_-_Self-Portrait_-_Google_Art_Project_%28454045%29.jpg',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 4,
        artist_name: 'Frans Hals',
        birth_year: 1582,
        death_year: 1666,
        nationality: 'Dutch',
        biography: 'Renowned for lively portraits and innovative brushwork.',
        artistPic_url: 'https://media.newyorker.com/photos/65392b52a1912050e0e2e641/3:4/w_600,h_800,c_limit/X11695-online.jpg',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 2,
        artist_name: 'Peter Paul Rubens',
        birth_year: 1577,
        death_year: 1640,
        nationality: 'Flemish',
        biography: 'Baroque painter known for dynamic compositions and sensual figures.',
        artistPic_url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Sir_Peter_Paul_Rubens_-_Portrait_of_the_Artist_-_Google_Art_Project.jpg/250px-Sir_Peter_Paul_Rubens_-_Portrait_of_the_Artist_-_Google_Art_Project.jpg',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 2,
        artist_name: 'Caravaggio',
        birth_year: 1571,
        death_year: 1610,
        nationality: 'Italian',
        biography: 'Revolutionary Baroque painter known for dramatic chiaroscuro.',
        artistPic_url: 'https://upload.wikimedia.org/wikipedia/commons/7/73/Bild-Ottavio_Leoni%2C_Caravaggio.jpg',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 2,
        artist_name: 'Artemisia Gentileschi',
        birth_year: 1593,
        death_year: 1656,
        nationality: 'Italian',
        biography: 'Baroque painter celebrated for powerful female protagonists.',
        artistPic_url: 'https://www.artnews.com/wp-content/uploads/2020/04/X10695-A5.jpg',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 2,
        artist_name: 'Diego Velázquez',
        birth_year: 1599,
        death_year: 1660,
        nationality: 'Spanish',
        biography: 'Court painter to Philip IV, known for Las Meninas and realism.',
        artistPic_url: 'https://www.arthistoryproject.com/site/assets/files/23715/diego-velazquez-obelisk-art-history.webp',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 2,
        artist_name: 'Gian Lorenzo Bernini',
        birth_year: 1598,
        death_year: 1680,
        nationality: 'Italian',
        biography: 'Baroque sculptor and architect known for expressive movement in marble.',
        artistPic_url: 'https://upload.wikimedia.org/wikipedia/commons/d/d5/Gian_Lorenzo_Bernini%2C_self-portrait%2C_c1623.jpg',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 2,
        artist_name: 'Pierre-Auguste Renoir',
        birth_year: 1841,
        death_year: 1919,
        nationality: 'French',
        biography: 'Impressionist painter known for vibrant light and saturated color, focusing on people in intimate and candid compositions.',
        artistPic_url: 'https://cdn.shopify.com/s/files/1/1551/3581/files/renoir_01_-_from_sothebys.jpg?79575',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 2,
        artist_name: 'Edgar Degas',
        birth_year: 1834,
        death_year: 1917,
        nationality: 'French',
        biography: 'Impressionist artist renowned for his mastery in capturing movement, particularly of dancers, through painting, sculpture, and drawing.',
        artistPic_url: 'https://images.squarespace-cdn.com/content/v1/57f0b8c859cc68fe6a908fb7/1475729635249-4WUH2Q5TWRNNSABBZ32T/image-asset.jpeg?format=2500w',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 2,
        artist_name: 'Camille Pissarro',
        birth_year: 1830,
        death_year: 1903,
        nationality: 'French',
        biography: 'Impressionist and Neo-Impressionist painter known for his rural and urban French scenes, and for mentoring artists like Cézanne and Gauguin.',
        artistPic_url: 'https://www.christies.com/media-library/images/features/articles/2021/03/04/camille-pissarro-update/camille-pissarro-hero-880.jpg',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 2,
        artist_name: 'Alfred Sisley',
        birth_year: 1839,
        death_year: 1899,
        nationality: 'British-French',
        biography: 'Impressionist painter celebrated for his serene landscapes and masterful depiction of light and atmosphere in nature.',
        artistPic_url: 'https://upload.wikimedia.org/wikipedia/commons/b/bf/Alfred_Sisley_photo_full.jpg',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('artists', null, {});
  }
};
