import express from "express";
import {
  createPoste,
  getPostes,
  updatePoste,
  deletePoste,
} from "../controllers/poste.controller.js";

const router = express.Router();

router.post("/", createPoste);
router.get("/", getPostes);
router.put("/:id", updatePoste);
router.delete("/:id", deletePoste);

export default router;