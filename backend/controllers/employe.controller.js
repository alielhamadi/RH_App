import Employe from "../models/employe.model.js";

export const createEmploye = async (req, res) => {
  try {
    const employe = await Employe.create(req.body);
    res.status(201).json(employe);
  } catch (err) {
    res.status(500).json(err);
  }
};

export const getEmployes = async (req, res) => {
  try {
    const data = await Employe.find()
      .populate("poste")
      .populate("departement");
    res.json(data);
  } catch (err) {
    res.status(500).json(err);
  }
};

export const getEmploye = async (req, res) => {
  try {
    const data = await Employe.findById(req.params.id)
      .populate("poste")
      .populate("departement");
    res.json(data);
  } catch (err) {
    res.status(500).json(err);
  }
};

export const updateEmploye = async (req, res) => {
  try {
    const data = await Employe.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(data);
  } catch (err) {
    res.status(500).json(err);
  }
};

export const deleteEmploye = async (req, res) => {
  try {
    await Employe.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json(err);
  }
};