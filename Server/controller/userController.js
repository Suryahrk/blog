import User from "../models/userModel.js";

// Register User
    const registerUser = async (req, res) => {
        try {
            const { username, email, number, password } = req.body;

            // 1. Validate inputs
            if (!username || !email || !number || !password) {
                return res.status(400).json({ message: "All fields are required" });
            }

            // 2. Check if email already exists
            const existingUser = await User.findOne({ email });
            if (existingUser) {
                return res.status(400).json({ message: "Email already registered" });
            }


            // 3. Create user
            const newUser = await User.create({
                username,
                email,
                number,
                password,
            });

            res.status(201).json({
                success: true,
                message: "User registered successfully",
                user: {
                    userId: newUser.userId,
                    username: newUser.username,
                    email: newUser.email,
                    number: newUser.number,
                },
            });
        } catch (error) {
            console.error("Register Error:", error);
            res.status(500).json({ message: "Server error" });
        }
    };

const listUsers = async (req, res) => {
    try {
        const users = await User.find().sort({ createdAt: -1 });
        const safeUsers = users.map(u => ({
            userId: u.userId,
            username: u.username,
            email: u.email,
            number: u.number,
            createdAt: u.createdAt
        }));

        return res.status(200).json({
            success: true,
            users: safeUsers
        });
    } catch (error) {
        console.error("List Users Error:", error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
}



const login = async (req, res) => {
    try {
        const { number, password } = req.body;

        // 1. Validate inputs
        if (!number || !password) {
            return res.status(400).json({ message: "Number and password are required" });
        }

        // 2. Check if user exists
        const user = await User.findOne({ number });
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        // 3. Check password
        if (user.password !== password) {
            return res.status(401).json({ message: "Incorrect password" });
        }

        // 4. Success
        res.status(200).json({
            success: true,
            message: "Login successful",
            user: {
                userId: user.userId,
                username: user.username,
                email: user.email,
                number: user.number,
            },
        });
    } catch (error) {
        console.error("Login Error:", error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
};

const getUserDetailsById = async (req, res) => {
  try {
    const { userId } = req.params;


    if (!userId) {
      return res.status(400).json({ message: "userId is required" });
    }

    // Find user by userId
    const user = await User.findOne({ userId: Number(userId) });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Return user details (exclude password)
    res.status(200).json({
      success: true,
      user: {
        userId: user.userId,
        username: user.username,
        email: user.email,
        number: user.number,
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    console.error("Error fetching user by ID:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export { registerUser, listUsers, login, getUserDetailsById };
