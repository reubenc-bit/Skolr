import { Router } from "express";
import { db } from "@workspace/db";
import { schools } from "@workspace/db";
import { eq } from "drizzle-orm";

const router = Router();

router.get("/schools", async (req, res) => {
  try {
    const rows = await db.select().from(schools).orderBy(schools.name);
    res.json(rows);
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/schools", async (req, res) => {
  try {
    const { name, address, phone, email, logo_url } = req.body;
    if (!name) { res.status(400).json({ error: "name is required" }); return; }
    const [school] = await db.insert(schools).values({
      name,
      address: address ?? null,
      phone: phone ?? null,
      email: email ?? null,
      logoUrl: logo_url ?? null,
    }).returning();
    res.status(201).json(school);
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/schools/:id", async (req, res) => {
  try {
    const [school] = await db.select().from(schools).where(eq(schools.id, req.params.id)).limit(1);
    if (!school) { res.status(404).json({ error: "Not found" }); return; }
    res.json(school);
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
