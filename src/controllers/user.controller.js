import User from "../models/user.model.js"; // ✅ default import fixed

export const saveUsername = async (req, res, next) => {
    try {
        const { username } = req.body;

        const existing = await User.findOne({ username });
        if (existing) {
            return res.status(409).json({
                success: false,
                message: "Username already exists"
            });
        }

        const user = await User.create({ username });

        return res.status(201).json({
            success: true,
            message: "Username saved successfully",
            data: user
        });
    } catch (error) {
        next(error);
    }
};

export const updateUsername = async (req, res, next) => {
    try {
        const { username: oldUsername } = req.params;
        const { username: newUsername } = req.body;

        const existing = await User.findOne({ username: newUsername });
        if (existing) {
            return res.status(409).json({
                success: false,
                message: "Username already taken"
            });
        }

        const user = await User.findOneAndUpdate(
            { username: oldUsername },
            { username: newUsername },
            { new: true, runValidators: true }
        );

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Username updated successfully",
            data: user
        });
    } catch (error) {
        next(error);
    }
};

export const deleteUsername = async (req, res, next) => {
    try {
        // const { id } = req.params;
        const { username } = req.params;

        const userToDelete = await User.findOne({ username });
        if (!userToDelete) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        const user = await User.findOneAndDelete({ username });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Username deleted successfully",
        });
    } catch (error) {
        next(error);
    }
};

export const getAllUsers = async (req, res, next) => {
    try {

        const users = await User.find();

        res.status(200).json({
            success: true,
            message: "Users fetched successfully",
            count: users.length,
            users
        });

    } catch (error) {
        next(error);
    }
};