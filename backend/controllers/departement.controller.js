import Departement from "../models/departement.model.js";

export const createDepartement = async (req, res) => {
  const data = await Departement.create(req.body);
  res.json(data);
};

export const getDepartements = async (req, res) => {
  const data = await Departement.find();
  res.json(data);
};

export const updateDepartement = async (req, res) => {
  const data = await Departement.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(data);
};

export const deleteDepartement = async (req, res) => {
  await Departement.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};