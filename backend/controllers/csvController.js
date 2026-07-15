import fs from "fs";
import csv from "csv-parser";
import Food from "../models/Food.js";

export const uploadCSV = async (req, res) => {
  try {
    // Check file
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload a CSV file.",
      });
    }

    console.log("Uploaded File:", req.file);
    console.log("Request Body:", req.body);

    const donorId = req.body.donor;

    if (!donorId) {
      fs.unlinkSync(req.file.path);

      return res.status(400).json({
        success: false,
        message: "Donor ID is missing.",
      });
    }

    const foods = [];

    fs.createReadStream(req.file.path)
      .pipe(csv())

      .on("data", (row) => {
    console.log(row);

    foods.push({
        foodName: row.foodName,
        category: row.category,
        quantity: Number(row.quantity),
        location: row.location,
        expiryDate: new Date(row.expiryDate),
        donor: donorId,
        status: "Available",
    });
})

      .on("end", async () => {
        try {
          fs.unlinkSync(req.file.path);

          console.log("Parsed Foods:", foods);

          if (foods.length === 0) {
            return res.status(400).json({
              success: false,
              message: "CSV contains no valid food records.",
            });
          }

          await Food.insertMany(foods);

          res.status(200).json({
            success: true,
            message: `${foods.length} food items uploaded successfully.`,
            total: foods.length,
          });
        } catch (err) {
          console.error("Database Error:", err);

          res.status(500).json({
            success: false,
            message: err.message,
          });
        }
      })

      .on("error", (err) => {
        console.error("CSV Parsing Error:", err);

        if (fs.existsSync(req.file.path)) {
          fs.unlinkSync(req.file.path);
        }

        res.status(500).json({
          success: false,
          message: "Error while reading CSV file.",
        });
      });

  } catch (error) {
    console.error("Upload Error:", error);

    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};