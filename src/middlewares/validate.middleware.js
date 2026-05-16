import mongoose from "mongoose";

export const validateUserName = (req, res, next) => {
    const { username } = req.body;

    if (!username || typeof username !== "string" || username.trim() === "") {
        return res.status(400).json({
            success: false,
            message: "Username is required must be a non-empty string"
        })
    }
    req.body.username = username.trim();
    next();
}

export const validateObjectId = (req, res, next) => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({
            success: false,
            message: "Invalid user ID formate"
        });
    }
    next();
}