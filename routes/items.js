// routes/items.js - CRUD routes for "items" collection
const { Router } = require("express");
const { ObjectId } = require("mongodb");
const { getDB } = require("../db");

const router = Router();

// Helper - get the items collection
function getCollection() {
  return getDB().collection("items");
}

// CREATE - POST /api/items
router.post("/", async (req, res) => {
  try {
    const { name, description, price } = req.body;

    // Basic validation
    if (!name) {
      return res.status(400).json({ error: "name is required" });
    }

    const newItem = {
      name,
      description: description || "",
      price: price || 0,
      createdAt: new Date(),
    };

    const result = await getCollection().insertOne(newItem);

    res.status(201).json({
      message: "Item created",
      item: { _id: result.insertedId, ...newItem },
    });
  } catch (err) {
    console.error("Create error:", err.message);
    res.status(500).json({ error: "Failed to create item" });
  }
});

// READ ALL - GET /api/items
router.get("/", async (req, res) => {
  try {
    const items = await getCollection().find({}).toArray();
    res.json({ count: items.length, items });
  } catch (err) {
    console.error("Read all error:", err.message);
    res.status(500).json({ error: "Failed to fetch items" });
  }
});

// READ ONE - GET /api/items/:id
router.get("/:id", async (req, res) => {
  try {
    // Check if id is a valid ObjectId
    if (!ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: "Invalid id format" });
    }

    const item = await getCollection().findOne({
      _id: new ObjectId(req.params.id),
    });

    if (!item) {
      return res.status(404).json({ error: "Item not found" });
    }

    res.json({ item });
  } catch (err) {
    console.error("Read one error:", err.message);
    res.status(500).json({ error: "Failed to fetch item" });
  }
});

// UPDATE - PUT /api/items/:id
router.put("/:id", async (req, res) => {
  try {
    if (!ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: "Invalid id format" });
    }

    const { name, description, price } = req.body;

    // Build update object with only provided fields
    const updateFields = {};
    if (name !== undefined) updateFields.name = name;
    if (description !== undefined) updateFields.description = description;
    if (price !== undefined) updateFields.price = price;
    updateFields.updatedAt = new Date();

    const result = await getCollection().updateOne(
      { _id: new ObjectId(req.params.id) },
      { $set: updateFields }
    );

    if (result.matchedCount === 0) {
      return res.status(404).json({ error: "Item not found" });
    }

    res.json({ message: "Item updated", modifiedCount: result.modifiedCount });
  } catch (err) {
    console.error("Update error:", err.message);
    res.status(500).json({ error: "Failed to update item" });
  }
});

// DELETE - DELETE /api/items/:id
router.delete("/:id", async (req, res) => {
  try {
    if (!ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: "Invalid id format" });
    }

    const result = await getCollection().deleteOne({
      _id: new ObjectId(req.params.id),
    });

    if (result.deletedCount === 0) {
      return res.status(404).json({ error: "Item not found" });
    }

    res.json({ message: "Item deleted" });
  } catch (err) {
    console.error("Delete error:", err.message);
    res.status(500).json({ error: "Failed to delete item" });
  }
});

module.exports = router;
