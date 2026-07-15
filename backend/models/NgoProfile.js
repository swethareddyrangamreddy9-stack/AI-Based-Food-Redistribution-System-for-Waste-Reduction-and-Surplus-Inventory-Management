import mongoose from "mongoose";

const ngoProfileSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      unique: true,
    },

    organizationName: {
      type: String,
      required: true,
    },

    registrationNumber: {
      type: String,
      required: true,
    },

    address: {
      type: String,
      required: true,
    },

    serviceArea: {
      type: String,
      required: true,
    },

    contactPerson: {
      type: String,
      required: true,
    },

    phone: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
    },

    operatingHours: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("NgoProfile", ngoProfileSchema);