import User from "../models/User.js";
import Food from "../models/Food.js";

// ================= Dashboard Statistics =================

export const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();

    const totalDonors = await User.countDocuments({
      role: "donor",
    });

    const totalNGOs = await User.countDocuments({
      role: "ngo",
    });

    const totalFood = await Food.countDocuments();

    const availableFood = await Food.countDocuments({
      status: "Available",
    });

    const today = new Date();

    const afterTwoDays = new Date();
    afterTwoDays.setDate(today.getDate() + 2);

    const expiringFood = await Food.countDocuments({
      expiryDate: {
        $gte: today,
        $lte: afterTwoDays,
      },
    });

    res.status(200).json({
      totalUsers,
      totalDonors,
      totalNGOs,
      totalFood,
      availableFood,
      expiringFood,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ================= All Users =================

export const getUsers = async (req, res) => {
  try {

    const users = await User.find().select("-password");

    res.status(200).json(users);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ================= Delete User =================

export const deleteUser = async (req, res) => {
  try {

    await User.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "User Deleted Successfully",
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ================= All Food =================

export const getFoods = async (req, res) => {
  try {

    const foods = await Food.find()
      .populate("donor", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json(foods);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ================= Delete Food =================

export const deleteFood = async (req, res) => {
  try {

    await Food.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Food Deleted Successfully",
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
