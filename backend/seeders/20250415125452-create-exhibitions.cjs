'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('exhibitions', [
      {
        user_id: 2,
        museum_id: 1,
        exhibition_name: 'Impressionist Visions',
        start_date: new Date('2024-10-01'),
        end_date: new Date('2024-12-31'),
        exhibition_description: 'A stunning journey through the masterpieces of Monet and Cézanne. A stunning journey through the masterpieces of Monet and Cézanne. A stunning journey through the masterpieces of Monet and Cézanne.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 3,
        museum_id: 2,
        exhibition_name: 'Abstract Expressionism: Chaos & Beauty',
        start_date: new Date('2024-02-01'),
        end_date: new Date('2024-03-15'),
        exhibition_description: 'Pollock and O’Keeffe reimagined with modern installations.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 4,
        museum_id: 4,
        exhibition_name: 'Dutch Golden Age',
        start_date: new Date('2024-04-01'),
        end_date: new Date('2024-06-01'),
        exhibition_description: 'Rembrandt and Van Gogh in dialogue across centuries.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 1,
        museum_id: 1,
        exhibition_name: 'Baroque Splendor',
        start_date: new Date('2024-08-01'),
        end_date: new Date('2024-09-15'),
        exhibition_description: 'The opulence of the Baroque period in one place.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 2,
        museum_id: 2,
        exhibition_name: 'Minimalism and Space',
        start_date: new Date('2024-06-10'),
        end_date: new Date('2024-07-25'),
        exhibition_description: 'A reflection on space and silence in art.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 3,
        museum_id: 3,
        exhibition_name: 'The Renaissance Revisited',
        start_date: new Date('2025-01-10'),
        end_date: new Date('2025-04-15'),
        exhibition_description: 'Leonardo to Michelangelo: timeless brilliance.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 4,
        museum_id: 4,
        exhibition_name: 'Modern Mythologies',
        start_date: new Date('2024-11-05'),
        end_date: new Date('2025-01-10'),
        exhibition_description: 'Myth and legend reinterpreted by modern minds.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 1,
        museum_id: 2,
        exhibition_name: 'Nature in Brushstrokes',
        start_date: new Date('2024-07-01'),
        end_date: new Date('2024-08-30'),
        exhibition_description: 'The natural world expressed through impressionist style.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 2,
        museum_id: 1,
        exhibition_name: 'Sculpting the Soul',
        start_date: new Date('2024-05-15'),
        end_date: new Date('2024-07-01'),
        exhibition_description: 'Sculptures that explore identity, emotion, and humanity.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 3,
        museum_id: 3,
        exhibition_name: 'Digital Dimensions',
        start_date: new Date('2025-02-01'),
        end_date: new Date('2025-03-15'),
        exhibition_description: 'Exploring how technology and digital art intersect.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 4,
        museum_id: 4,
        exhibition_name: 'From Earth to Canvas',
        start_date: new Date('2024-12-01'),
        end_date: new Date('2025-02-15'),
        exhibition_description: 'Landscapes painted through centuries.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 1,
        museum_id: 1,
        exhibition_name: 'Cubist Perspectives',
        start_date: new Date('2024-09-01'),
        end_date: new Date('2024-10-15'),
        exhibition_description: 'Exploring the abstract geometry of Cubism.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 2,
        museum_id: 2,
        exhibition_name: 'War & Art',
        start_date: new Date('2025-03-01'),
        end_date: new Date('2025-04-30'),
        exhibition_description: 'The reflection of conflict in creative expression.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 3,
        museum_id: 3,
        exhibition_name: 'The Feminine Form',
        start_date: new Date('2024-08-01'),
        end_date: new Date('2024-09-10'),
        exhibition_description: 'A study of women through sculpture and paint.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 4,
        museum_id: 4,
        exhibition_name: 'Fantasy and Folklore',
        start_date: new Date('2024-10-01'),
        end_date: new Date('2024-11-30'),
        exhibition_description: 'Visual storytelling through legends and fairy tales.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 1,
        museum_id: 1,
        exhibition_name: 'Black and White',
        start_date: new Date('2025-01-15'),
        end_date: new Date('2025-03-01'),
        exhibition_description: 'The power of monochrome in art.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 2,
        museum_id: 2,
        exhibition_name: 'Light and Shadow',
        start_date: new Date('2024-05-01'),
        end_date: new Date('2024-06-15'),
        exhibition_description: 'Exploring chiaroscuro in classical and modern painting.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 3,
        museum_id: 3,
        exhibition_name: 'Revolutionary Brushes',
        start_date: new Date('2024-07-15'),
        end_date: new Date('2024-09-01'),
        exhibition_description: 'Art movements that changed history.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 4,
        museum_id: 4,
        exhibition_name: 'Beyond the Canvas',
        start_date: new Date('2024-06-01'),
        end_date: new Date('2024-07-15'),
        exhibition_description: 'Experimental installations pushing the boundaries.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 1,
        museum_id: 1,
        exhibition_name: 'Portraits of Time',
        start_date: new Date('2024-10-15'),
        end_date: new Date('2024-12-01'),
        exhibition_description: 'Portraits that capture the essence of different eras.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 2,
        museum_id: 2,
        exhibition_name: 'Dreamscapes',
        start_date: new Date('2025-02-15'),
        end_date: new Date('2025-04-01'),
        exhibition_description: 'A surreal voyage into imagined realities.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 3,
        museum_id: 3,
        exhibition_name: 'Echoes of the East',
        start_date: new Date('2024-09-01'),
        end_date: new Date('2024-10-31'),
        exhibition_description: 'Asian influence and expression in Western art.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 4,
        museum_id: 4,
        exhibition_name: 'Color Theory',
        start_date: new Date('2024-11-10'),
        end_date: new Date('2025-01-01'),
        exhibition_description: 'A visual breakdown of color’s emotional language.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 1,
        museum_id: 1,
        exhibition_name: 'Art of the Metropolis',
        start_date: new Date('2025-05-01'),
        end_date: new Date('2025-07-15'),
        exhibition_description: 'A deep dive into the urban art scene, from graffiti to digital installations.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 2,
        museum_id: 2,
        exhibition_name: 'Virtual Reality: A New Frontier',
        start_date: new Date('2025-06-01'),
        end_date: new Date('2025-08-01'),
        exhibition_description: 'Exploring the intersection of art and virtual reality, where technology meets imagination.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 3,
        museum_id: 3,
        exhibition_name: 'Art and Artificial Intelligence',
        start_date: new Date('2025-07-01'),
        end_date: new Date('2025-09-01'),
        exhibition_description: 'The merging of creativity and technology through AI-generated artwork.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 4,
        museum_id: 4,
        exhibition_name: 'Reimagining History',
        start_date: new Date('2025-08-01'),
        end_date: new Date('2025-10-01'),
        exhibition_description: 'Contemporary artists reflect on and reinterpret historical moments.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 5,
        museum_id: 5,
        exhibition_name: 'The Future of Nature',
        start_date: new Date('2025-09-01'),
        end_date: new Date('2025-11-15'),
        exhibition_description: 'Art inspired by sustainability, nature, and the environment in the face of climate change.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 1,
        museum_id: 1,
        exhibition_name: 'Cybernetic Art',
        start_date: new Date('2025-10-01'),
        end_date: new Date('2025-12-01'),
        exhibition_description: 'Art inspired by cybernetics, exploring the relationship between humans and machines.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 2,
        museum_id: 2,
        exhibition_name: 'The Rise of Augmented Reality',
        start_date: new Date('2025-11-01'),
        end_date: new Date('2026-01-15'),
        exhibition_description: 'Exploring the possibilities of augmented reality in modern art and the gallery experience.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 3,
        museum_id: 3,
        exhibition_name: 'Transhumanism in Art',
        start_date: new Date('2025-12-01'),
        end_date: new Date('2026-02-01'),
        exhibition_description: 'Art reflecting the philosophical and technological exploration of transcending human limitations.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 4,
        museum_id: 4,
        exhibition_name: 'The Digital Canvas',
        start_date: new Date('2026-01-01'),
        end_date: new Date('2026-03-01'),
        exhibition_description: 'A showcase of digital artists and the growing influence of pixels in the art world.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 5,
        museum_id: 5,
        exhibition_name: 'Post-Humanism and the Future',
        start_date: new Date('2026-02-01'),
        end_date: new Date('2026-04-15'),
        exhibition_description: 'A speculative look at the post-human world through the eyes of contemporary artists.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 1,
        museum_id: 1,
        exhibition_name: 'Artificial Dreams',
        start_date: new Date('2026-03-01'),
        end_date: new Date('2026-05-01'),
        exhibition_description: 'A surreal exhibition exploring AI-generated art that imagines alternate worlds.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 2,
        museum_id: 2,
        exhibition_name: 'Reconstructing Reality',
        start_date: new Date('2026-04-01'),
        end_date: new Date('2026-06-01'),
        exhibition_description: 'A look at how artists are reconstructing reality through mixed media and augmented visuals.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 3,
        museum_id: 3,
        exhibition_name: 'The Future of Abstract Art',
        start_date: new Date('2026-05-01'),
        end_date: new Date('2026-07-01'),
        exhibition_description: 'Innovative abstract art that questions the very essence of visual expression in the digital age.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 4,
        museum_id: 4,
        exhibition_name: 'Art in the Age of Climate Crisis',
        start_date: new Date('2026-06-01'),
        end_date: new Date('2026-08-01'),
        exhibition_description: 'Art responding to the environmental crisis, exploring sustainability and climate change through creative expression.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 5,
        museum_id: 5,
        exhibition_name: 'Future Visionaries',
        start_date: new Date('2026-07-01'),
        end_date: new Date('2026-09-01'),
        exhibition_description: 'Emerging artists who are reshaping the art world through groundbreaking concepts and digital mediums.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 1,
        museum_id: 1,
        exhibition_name: 'AI and the Creative Process',
        start_date: new Date('2026-08-01'),
        end_date: new Date('2026-10-01'),
        exhibition_description: 'Exploring how artificial intelligence is used as a tool in the creative process, pushing artistic boundaries.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        user_id: 2,
        museum_id: 2,
        exhibition_name: 'Evolving Forms',
        start_date: new Date('2026-09-01'),
        end_date: new Date('2026-11-01'),
        exhibition_description: 'A celebration of art that evolves and adapts, from generative art to dynamic installations.',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('exhibitions', null, {});
  }
};

