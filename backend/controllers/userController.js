const User = require('../models/User');

/**
 * Create user
 * POST /api/users
 */
const createUser = async (req, res) => {
    try {
        const { name, email } = req.body;
        
        // Validation
        if (!name || !email) {
            return res.status(400).json({
                success: false,
                message: 'Name and email are required'
            });
        }
        
        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid email format'
            });
        }
        
        // Validate name length
        if (name.trim().length < 2) {
            return res.status(400).json({
                success: false,
                message: 'Name must be at least 2 characters long'
            });
        }
        
        // Create user
        const user = await User.create(name.trim(), email.toLowerCase().trim());
        
        return res.status(201).json({
            success: true,
            message: 'User created successfully',
            user
        });
        
    } catch (error) {
        console.error('Error creating user:', error);
        
        if (error.message === 'Email already registered') {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }
        
        return res.status(500).json({
            success: false,
            message: 'Error creating user',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
};

/**
 * Get all users
 * GET /api/users
 */
const getAllUsers = async (req, res) => {
    try {
        const users = await User.getAll();
        
        return res.status(200).json({
            success: true,
            message: 'Users fetched successfully',
            users
        });
        
    } catch (error) {
        console.error('Error fetching users:', error);
        
        return res.status(500).json({
            success: false,
            message: 'Error fetching users',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
};

/**
 * Get user by ID
 * GET /api/users/:id
 */
const getUserById = async (req, res) => {
    try {
        const { id } = req.params;
        
        if (!id || isNaN(id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid user ID'
            });
        }
        
        const user = await User.getById(id);
        
        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }
        
        return res.status(200).json({
            success: true,
            message: 'User fetched successfully',
            user
        });
        
    } catch (error) {
        console.error('Error fetching user:', error);
        
        return res.status(500).json({
            success: false,
            message: 'Error fetching user',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
};

module.exports = {
    createUser,
    getAllUsers,
    getUserById
};
