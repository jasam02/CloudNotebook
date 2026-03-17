import { Router } from "express";
import { Workspace } from "../models/workspace.model.js";

const router = Router();

router.get("/", async(_req, res) => {
    try {
        const workspaces = await Workspace.find().sort({createdAt: -1});
        res.json(workspaces);
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch workspaces", error });
    }
});

router.post("/", async(req, res) => {
    try {
        const { name, description, owner } = req.body;

        const workspace = await Workspace.create({
            name,
            description,
            owner
        });

        res.status(201).json(workspace);
    } catch (error) {
        res.status(500).json({ message: "Failed to create workspace", error});
    }
});

router.delete("/:id", async(req, res) => {
    try {
        const deleted = await Workspace.findByIdAndDelete(req.params.id);

        if(!deleted) {
            res.status(404).json({ message: "Workspace not found" });
            return;
        }

        res.json({ message: "Workspace deleted" });
    } catch (error) {
        res.status(500).json({ message: "Failed to delete workspace", error });
    }
});

export default router;