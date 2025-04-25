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
    // 1) pull everything from req.body, including lat/long and any pasted URL
    const {
      museum_name,
      museum_location,
      website,
      contact,
      museum_description,
      latitude,
      longitude,
      museumPic_url: bodyPicUrl
    } = req.body;
  
    try {
      // 2) prefer uploaded file, else use pasted URL (or null)
      const museumPic_url = req.file
        ? `/uploads/${req.file.filename}`
        : (bodyPicUrl || null);
  
      // 3) send all fields to the service
      const newMuseum = await museumService.createMuseum({
        museum_name,
        museum_location,
        website,
        contact,
        museum_description,
        latitude,
        longitude,
        museumPic_url
      });
      req.io?.emit('museumCreated', newMuseum); 
      res.status(201).json(newMuseum);
    } catch (error) {
      console.error("[CREATE MUSEUM ERROR]", error);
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
      museum_description,
      latitude,
      longitude,
      museumPic_url: bodyPicUrl
    } = req.body;
    try {
      // 1) determine new pic URL: file > pasted URL > unchanged
      let museumPic_url;
      if (req.file) {
        museumPic_url = `/uploads/${req.file.filename}`;
      } else if (bodyPicUrl !== undefined) {
        // if the client sent an explicit "" it will clear the URL
        museumPic_url = bodyPicUrl || null;
      }
  
      // 2) build update object
      const updateData = {
        museum_name,
        museum_location,
        website,
        contact,
        museum_description,
        latitude,
        longitude,
        // only include the pic field if we've got something to set (or clear)
        ...(museumPic_url !== undefined && { museumPic_url })
      };
  
      const updated = await museumService.updateMuseum(id, updateData);
      if (updated) {
        req.io?.emit('museumUpdated', updated);
        return res.status(200).json(updated);
      }
      return res.status(404).json({ error: 'Museum not found' });
    } catch (error) {
      console.error("[UPDATE MUSEUM ERROR]", error);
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
          req.io?.emit('museumDeleted', id);
            res.status(200).json({ message: 'Museum deleted' });
        } else {
            res.status(404).json({ message: 'Museum not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Error deleting museum', error: error.message });
    }
};