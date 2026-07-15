import Food from "../models/Food.js";
import Notification from "../models/Notification.js";
import User from "../models/User.js";
// ==================== Add Food ====================

export const addFood = async (req, res) => {
  try {
    const food = await Food.create(req.body);

    const ngos = await User.find({ role: "ngo" });

for (const ngo of ngos) {
  await Notification.create({
    user: ngo._id,
    title: "New Donation Available",
    message: `${food.foodName} is available at ${food.location}`,
  });
}

    res.status(201).json({
      success: true,
      message: "Food Added Successfully",
      food,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==================== Get All Foods ====================

export const getFoods = async (req, res) => {
  try {
    const foods = await Food.find()
      .populate("donor", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json(foods);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==================== Accept Food ====================
// Accept Food
export const acceptFood = async (req, res) => {
  try {
    const { id } = req.params;

    // NGO ID sent from frontend
    const { ngoId } = req.body;

    const food = await Food.findById(id);

    if (!food) {
      return res.status(404).json({
        success: false,
        message: "Food not found",
      });
    }

    if (food.status !== "Available") {
      return res.status(400).json({
        success: false,
        message: "Food is already accepted.",
      });
    }

    food.status = "Accepted";
    food.acceptedBy = ngoId;
    food.acceptedAt = new Date();

    await food.save();

    res.status(200).json({
      success: true,
      message: "Food Accepted Successfully",
      food,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};
// Schedule Pickup
export const schedulePickup = async (req, res) => {
  try {
    const { id } = req.params;

    const { pickupDate, pickupTime } = req.body;

    const food = await Food.findById(id);

    if (!food) {
      return res.status(404).json({
        success: false,
        message: "Food not found",
      });
    }

    food.pickupDate = pickupDate;
    food.pickupTime = pickupTime;

    await food.save();

    res.status(200).json({
      success: true,
      message: "Pickup Scheduled Successfully",
      food,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};
// Get Donation History for NGO
export const getDonationHistory = async (req, res) => {
  try {
    const { ngoId } = req.params;

    const foods = await Food.find({
      acceptedBy: ngoId,
    })
      .populate("donor", "name email")
      .sort({ acceptedAt: -1 });

    res.status(200).json({
      success: true,
      foods,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};
export const getPickupSchedule = async (req, res) => {
  try {

    const foods = await Food.find({
      acceptedBy: req.params.ngoId,
    }).populate("donor");

    res.json(foods);

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};
export const markPickedUp = async (req, res) => {
  try {

    const food = await Food.findById(req.params.id);

    if (!food) {
      return res.status(404).json({
        success: false,
        message: "Food not found",
      });
    }

    food.status = "Picked Up";

    await food.save();

    res.json({
      success: true,
      message: "Food Picked Up Successfully",
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};