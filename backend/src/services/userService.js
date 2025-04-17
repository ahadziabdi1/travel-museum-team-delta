import { User } from '../models/index.js';

const userService = {
    async getAllUsers() {
        return await User.findAll();
    },

    async getUserById(id) {
        return await User.findByPk(id);
    },

    async createUser(data) {
        return await User.create(data);
    },

    async updateUser(id, data) {
        const user = await User.findByPk(id);
        if (!user) return null;

        await user.update(data);
        return user;
    },

    async deleteUser(id) {
        return await User.destroy({ where: { user_id: id } });
    }
};

export default userService;
