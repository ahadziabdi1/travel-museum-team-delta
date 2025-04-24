import museumService from '../services/museumService.js';

export const getAllMuseums = async (req, res) => {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;
    const search = req.query.search || "";

    try {
        const result = await museumService.getAllMuseums(page, limit, search);
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving museums', error: error.message });
    }
};



export const getMuseumById = async (req, res) => {
    const { id } = req.params;
    try {
        const museum = await museumService.getMuseumById(id);
        if (museum) {
            res.status(200).json(museum);
        } else {
            res.status(404).json({ message: 'Museum not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving museum', error: error.message });
    }
};

export const createMuseum = async (req, res) => {
    const {
        museum_name,
        museum_location,
        website,
        contact,
        museum_description
    } = req.body;

    try {
        const museumPic_url = req.file ? `/uploads/${req.file.filename}` : null;

        const newMuseum = await museumService.createMuseum({
            museum_name,
            museum_location,
            website,
            contact,
            museum_description,
            museumPic_url
        });

        res.status(201).json(newMuseum);
    } catch (error) {
        console.error(error);
        if (error.message.includes('already exists')) {
            return res.status(400).json({ error: error.message });
        }
        res.status(500).json({ error: 'Internal server error' });
    }
};


export const updateMuseum = async (req, res) => {
    const { id } = req.params;
    const {
      museum_name,
      museum_location,
      website,
      contact,
      museum_description
    } = req.body;
  
    try {
      const museumPic_url = req.file ? `/uploads/${req.file.filename}` : undefined;
  
      const updatedMuseum = await museumService.updateMuseum(id, {
        museum_name,
        museum_location,
        website,
        contact,
        museum_description,
        ...(museumPic_url && { museumPic_url }) 
      });
  
      if (updatedMuseum) {
        res.status(200).json(updatedMuseum);
      } else {
        res.status(404).json({ error: 'Museum not found' });
      }
    } catch (error) {
      console.error(error);
      if (error.message.includes('already exists')) {
        return res.status(400).json({ error: error.message });
      }
      res.status(500).json({ error: 'Internal server error' });
    }
  };


export const deleteMuseum = async (req, res) => {
    const { id } = req.params;
    try {
        const result = await museumService.deleteMuseum(id);
        if (result) {
            res.status(200).json({ message: 'Museum deleted' });
        } else {
            res.status(404).json({ message: 'Museum not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Error deleting museum', error: error.message });
    }
};
