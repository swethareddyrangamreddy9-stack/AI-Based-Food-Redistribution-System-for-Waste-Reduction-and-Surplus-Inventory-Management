import fs from "fs";
import csv from "csv-parser";
import Food from "../models/Food.js";

export const uploadCSV = async (req, res) => {
  try {
    const foods = [];

    const donorId = req.body.donor;

    fs.createReadStream(req.file.path)
      .pipe(csv())
      .on("data", (row) => {
        foods.push({
          foodName: row.foodName,
          category: row.category,
          quantity: Number(row.quantity),
          location: row.location,
          expiryDate: row.expiryDate,
          donor: donorId,
          status: "Available",
        });
      })
      .on("end", async () => {
        await Food.insertMany(foods);

        fs.unlinkSync(req.file.path);

        res.status(200).json({
          success: true,
          message: "CSV Uploaded Successfully",
        });
      });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};