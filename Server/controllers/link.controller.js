import Link from "../models/link.model.js";

// Controller to create a new link
export const createLink = async (req, res) => {
    try {
        const { url, title, description, tags } = req.body;
        const newLink = new Link({ url, title, description, tags });
        const savedLink = await newLink.save();
        res.status(201).json(savedLink);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Controller to delete a link by id
export const deleteLink = async (req, res) => {
    try {
        const { id } = req.params;
        const deleted = await Link.findByIdAndDelete(id);
        if (!deleted) {
            return res.status(404).json({ error: "Link not found" });
        }
        res.json({ message: "Link deleted successfully" });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Controller to get links with optional tag and search filters
export const getLinks = async (req, res) => {
    try {
        const { tag, search } = req.query;
        let filter = {};
        if (tag) {
            filter.tags = tag;
        }
        if (search) {
            filter.title = { $regex: search, $options: "i" };
        }
        const links = await Link.find(filter).select("url title tags");
        const formatted = links.map(link => ({
            url: link.url,
            title: link.title,
            tags: link.tags
        }));
        res.json(formatted);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};


// Controller to update a link's title and tags
export const updateLink = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, tags } = req.body;
        const updated = await Link.findByIdAndUpdate(
            id,
            { title, tags },
            { new: true, runValidators: true, select: "_id url title tags" }
        );
        if (!updated) {
            return res.status(404).json({ error: "Link not found" });
        }
        res.json({
            id: updated._id,
            url: updated.url,
            title: updated.title,
            tags: updated.tags
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};
