import mongoose from "mongoose";

const posteSchema = new mongoose.Schema(
  {
    titre: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.model("Poste", posteSchema);