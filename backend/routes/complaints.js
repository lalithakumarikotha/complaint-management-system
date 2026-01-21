import express from "express";
import { db } from "../db.js";
import { complaints } from "../schema.js";
import { eq } from "drizzle-orm";

const router = express.Router();

// Create complaint
router.post("/", async (req, res) => {
  await db.insert(complaints).values(req.body);
  res.json({ message: "Complaint submitted" });
});

// Get all complaints
router.get("/", async (req, res) => {
  const data = await db.select().from(complaints);
  res.json(data);
});

// Update status
router.put("/:id", async (req, res) => {
  await db
    .update(complaints)
    .set({ status: req.body.status })
    .where(eq(complaints.id, Number(req.params.id)));

  res.json({ message: "Status updated" });
});

// Delete complaint
router.delete("/:id", async (req, res) => {
  await db
    .delete(complaints)
    .where(eq(complaints.id, Number(req.params.id)));

  res.json({ message: "Deleted" });
});

export default router;
