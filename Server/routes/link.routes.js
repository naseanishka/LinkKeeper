import express from "express";
import { createLink, getLinks, updateLink, deleteLink } from "../controllers/link.controller.js";

const router = express.Router();


// POST /api/links - Create a new link
router.post("/", createLink);

// GET /api/links - Get links with optional tag and search filters
router.get("/", getLinks);

// PATCH /api/links/:id - Update link title and tags
router.patch("/:id", updateLink);

// DELETE /api/links/:id - Delete a link by id
router.delete("/:id", deleteLink);

export default router;
