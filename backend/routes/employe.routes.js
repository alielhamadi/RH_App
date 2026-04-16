import express from "express";
import {
  createEmploye,
  getEmployes,
  getEmploye,
  updateEmploye,
  deleteEmploye,
} from "../controllers/employe.controller.js";

const router = express.Router();

router.post("/", createEmploye);
router.get("/", getEmployes);
router.get("/:id", getEmploye);
router.put("/:id", updateEmploye);
router.delete("/:id", deleteEmploye);

export default router;