import { Op } from 'sequelize';
import { User } from '../models/index.js';

const userService = {
    async getAllUsers() {
        return await User.findAll();
    },

    async getUserById(id) {
        return await User.findByPk(id);
    },

    async createUser(data) {
        const exists = await User.findOne({
            where: {
                [Op.or]: [
                    { email: data.email },
                    { name: data.name }
                ]
            }
        });
        if (exists) {
            throw new Error('A user with that email or name already exists');
        }

        if (data.museum_id && data.role !== 'curator') {
            throw new Error('museum_id can only be set for users with role curator');
        }

        return await User.create(data);
    },

    async updateUser(id, data) {
        const user = await User.findByPk(id);
        if (!user) return null;

        if (data.email || data.name) {
            const conflict = await User.findOne({
                where: {
                    [Op.or]: [
                        data.email ? { email: data.email } : null,
                        data.name ? { name: data.name } : null
                    ].filter(Boolean),
                    user_id: { [Op.ne]: id }
                }
            });
            if (conflict) {
                throw new Error('A user with that email or name already exists');
            }
        }

        const roleToCheck = data.role ?? user.role;
        if (data.museum_id && roleToCheck !== 'curator') {
            throw new Error('museum_id can only be set for users with role curator');
        }

        await user.update(data);
        return user;
    },

    async deleteUser(id) {
        return await User.destroy({ where: { user_id: id } });
    }
};

export default userService;
