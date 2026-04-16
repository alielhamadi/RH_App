import express from "express";
import {
  createDepartement,
  getDepartements,
  updateDepartement,
  deleteDepartement,
} from "../controllers/departement.controller.js";

const router = express.Router();

router.post("/", createDepartement);
router.get("/", getDepartements);
router.put("/:id", updateDepartement);
router.delete("/:id", deleteDepartement);

export default router;