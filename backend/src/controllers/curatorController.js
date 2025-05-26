import { Exhibition, Artist, Painting } from '../models/index.js';

export const getCuratorActivityHeatmap = async (req, res) => {
    try {
        const curatorId = req.params.id;

        const [exhibitions, artists, paintings] = await Promise.all([
            Exhibition.findAll({ where: { user_id: curatorId }, attributes: ['createdAt'] }),
            Artist.findAll({ where: { user_id: curatorId }, attributes: ['createdAt'] }),
            Painting.findAll({ where: { user_id: curatorId }, attributes: ['createdAt'] }),
        ]);

        const activityMap = {};

        const addToActivity = (items) => {
            items.forEach(item => {
                const dateStr = item.createdAt.toISOString().split('T')[0];
                if (!activityMap[dateStr]) activityMap[dateStr] = 0;
                activityMap[dateStr]++;
            });
        };

        addToActivity(exhibitions);
        addToActivity(artists);
        addToActivity(paintings);

        return res.json(activityMap);
    } catch (error) {
        console.error('Error generating curator heatmap:', error);
        return res.status(500).json({ error: 'Server error' });
    }
};
