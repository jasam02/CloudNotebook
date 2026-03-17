import mongoose from "mongoose";

const workspaceSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },
        description: {
            type: String,
            default: ""
        },
        owner: {
            type: String,
            default: "owner"
        }
    },
    {
        timestamps: true
    }
);

export const Workspace = mongoose.model("Workspace", workspaceSchema);