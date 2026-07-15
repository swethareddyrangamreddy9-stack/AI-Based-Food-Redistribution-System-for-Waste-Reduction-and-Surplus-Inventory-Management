import mongoose from "mongoose";

const foodSchema = new mongoose.Schema(
  {
    foodName: {
      type: String,
      required: true,
      trim: true,
    },

    category: {
      type: String,
      required: true,
      enum: [
        "Cooked Food",
        "Fruits",
        "Vegetables",
        "Bakery",
        "Dairy",
        "Snacks",
        "Beverages",
      ],
    },

    quantity: {
      type: Number,
      required: true,
      min: 1,
    },

    location: {
      type: String,
      required: true,
      trim: true,
    },

    expiryDate: {
      type: Date,
      required: true,
    },

    donor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    status: {
      type: String,
      enum: ["Available", "Accepted", "Picked Up", "Delivered"],
      default: "Available",
    },
    acceptedBy: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "User",
  default: null,
},

acceptedAt: {
  type: Date,
  default: null,
},
pickupDate: {
  type: Date,
  default: null,
},

pickupTime: {
  type: String,
  default: "",
},
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Food", foodSchema);