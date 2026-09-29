import mongoose from "mongoose";
import AutoIncrementFactory from "mongoose-sequence";

const AutoIncrement = AutoIncrementFactory(mongoose);

const userSchema = new mongoose.Schema(
    {
        userId: {
            type: Number,
        },
        username: {
            type: String,
            required: true,
            trim: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
        },
        number: {
            type: String, // you can use Number if needed
            required: true,
        },
        password: {
            type: String,
            required: true,
        },
    },
    { timestamps: true }
);

// Auto Increment userId
userSchema.plugin(AutoIncrement, { inc_field: "userId", id: "user_seq" });

const User = mongoose.model("User", userSchema);
export default User;
