import models from '../models/index.js'; 
const { User } = models;

export const getAllUsers = async (req, res) => {
    try {
        const users = await User.findAll({ attributes: { exclude: ['pass_hash', 'pass_salt'] } });
        res.json(users);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch users.' });
    }
};

export const getUserById = async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id, {
            attributes: { exclude: ['pass_hash', 'pass_salt'] },
        });
        if (!user) return res.status(404).json({ message: 'User not found' });
        res.json(user);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch user.' });
    }
};

export const registerUser = async (req, res) => {
    const { name, email, password, role, museum_id } = req.body;

    try {
        const existing = await User.findOne({ where: { email } });
        if (existing) return res.status(400).json({ error: 'Email already registered.' });

        const newUser = await User.create({ name, email, password, role, museum_id });
        res.status(201).json({ message: 'User created successfully', user_id: newUser.user_id });
    } catch (err) {
        res.status(500).json({ error: 'User registration failed.' });
    }
};

export const loginUser = async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ where: { email } });
        if (!user) return res.status(401).json({ error: 'Invalid credentials' });

        const bcrypt = await import('bcryptjs');
        const isMatch = await bcrypt.compare(password, user.pass_hash);
        if (!isMatch) return res.status(401).json({ error: 'Invalid credentials' });

        res.json({
            message: 'Login successful',
            user: {
                user_id: user.user_id,
                name: user.name,
                email: user.email,
                role: user.role,
            },
        });
    } catch (err) {
        res.status(500).json({ error: 'Login failed' });
    }
};

export const updateUser = async (req, res) => {
    const { id } = req.params;
    const { name, email, password, role, museum_id, is_verified, is_blocked } = req.body;

    try {
        const user = await User.findByPk(id);
        if (!user) return res.status(404).json({ error: 'User not found' });

        user.name = name ?? user.name;
        user.email = email ?? user.email;
        user.role = role ?? user.role;
        user.password = password ?? user.password;
        user.museum_id = museum_id ?? user.museum_id;
        user.is_verified = is_verified ?? user.is_verified;
        user.is_blocked = is_blocked ?? user.is_blocked;

        await user.save();

        res.json({ message: 'User updated successfully' });
    } catch (err) {
        res.status(500).json({ error: 'Failed to update user.' });
    }
};

export const deleteUser = async (req, res) => {
    const { id } = req.params;

    try {
        const deleted = await User.destroy({ where: { user_id: id } });
        if (!deleted) return res.status(404).json({ error: 'User not found' });

        res.json({ message: 'User deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: 'Failed to delete user.' });
    }
};
