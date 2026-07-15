import NgoProfile from "../models/NgoProfile.js";

// Save or Update Profile
export const saveProfile = async (req, res) => {
  try {

    const { user } = req.body;

    const profile = await NgoProfile.findOneAndUpdate(
      { user },
      req.body,
      {
        new: true,
        upsert: true,
      }
    );

    res.status(200).json({
      success: true,
      profile,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// Get Profile
export const getProfile = async (req, res) => {
  try {

    const profile = await NgoProfile.findOne({
      user: req.params.userId,
    });

    res.status(200).json({
      success: true,
      profile,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};