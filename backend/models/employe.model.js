import mongoose from "mongoose";

const employeSchema = new mongoose.Schema(
  {
    nom: String,
    email: String,
    poste: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Poste",
    },
    departement: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Departement",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Employe", employeSchema);