import Poste from "../models/poste.model.js";

export const createPoste = async (req, res) => {
  const data = await Poste.create(req.body);
  res.json(data);
};

export const getPostes = async (req, res) => {
  const data = await Poste.find();
  res.json(data);
};

export const updatePoste = async (req, res) => {
  const data = await Poste.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(data);
};

export const deletePoste = async (req, res) => {
  await Poste.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};