import express from 'express';
import * as PaintingsController from '../controllers/paintingsController.js';
import upload from '../middleware/multer.js';
import authMiddleware from '../middleware/authMiddleware.js';
import { ensureRole } from '../middleware/roleMiddleware.js';
import { ensureAccess } from '../middleware/ownershipMiddleware.js';
import { Painting } from '../models/index.js';

const router = express.Router();

//public routes
router.get('/', PaintingsController.getAllPaintings);
router.get('/:id', PaintingsController.getPaintingById);
router.get('/unique', PaintingsController.getDistinctStyles);
router.get("/style/:style", PaintingsController.getPaintingsByStyle);
//
router.use(authMiddleware.hasToken);

router.get('/dashboard', ensureRole('admin', 'curator'), PaintingsController.getDashboardPaintings);   // add pls
router.post('/', ensureRole('admin', 'curator'), upload.single('paintingPic'), PaintingsController.createPainting);
router.put('/:id', ensureAccess(Painting, 'id', { ownerField: 'created_by', museumField: 'museum_id' }), upload.single('paintingPic'), PaintingsController.updatePainting);
router.delete('/:id', ensureAccess(Painting, 'id', { ownerField: 'created_by', museumField: 'museum_id' }), PaintingsController.deletePainting);
router.get('/by-user/:userId', authMiddleware.hasToken, (req, res, next) => {
    const requestedUser = Number(req.params.userId);
    const me = req.user.id;
    const role = req.user.role;
    if (role === 'admin' || requestedUser === me) {
        return next();
    }
    return res.status(403).json({ error: 'Forbidden' });
}, PaintingsController.getPaintingsByUser);
export default router;
