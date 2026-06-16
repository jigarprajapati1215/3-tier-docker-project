const pool = require('../config/database');

class User {
    /**
     * Create a new user
     */
    static async create(name, email) {
        try {
            const connection = await pool.getConnection();
            
            // Check if email already exists
            const [existingUser] = await connection.query(
                'SELECT id FROM users WHERE email = ?',
                [email]
            );
            
            if (existingUser.length > 0) {
                connection.release();
                throw new Error('Email already registered');
            }
            
            // Insert new user
            const [result] = await connection.query(
                'INSERT INTO users (name, email, created_at) VALUES (?, ?, NOW())',
                [name, email]
            );
            
            connection.release();
            
            return {
                id: result.insertId,
                name,
                email,
                created_at: new Date()
            };
            
        } catch (error) {
            throw error;
        }
    }
    
    /**
     * Get all users
     */
    static async getAll() {
        try {
            const connection = await pool.getConnection();
            
            const [users] = await connection.query(
                'SELECT id, name, email, created_at FROM users ORDER BY created_at DESC'
            );
            
            connection.release();
            
            return users;
            
        } catch (error) {
            throw error;
        }
    }
    
    /**
     * Get user by ID
     */
    static async getById(id) {
        try {
            const connection = await pool.getConnection();
            
            const [users] = await connection.query(
                'SELECT id, name, email, created_at FROM users WHERE id = ?',
                [id]
            );
            
            connection.release();
            
            return users.length > 0 ? users[0] : null;
            
        } catch (error) {
            throw error;
        }
    }
}

module.exports = User;
