import React from "react";
import BarcodeScannerComponent from "react-qr-barcode-scanner";

const QRScanner = ({ onScan }) => {
  return (
    <div className="text-center">
      <BarcodeScannerComponent
        width={400}
        height={300}
        onUpdate={(err, result) => {
          console.log("Error:", err);
          console.log("Result:", result);

          if (result) {
            console.log("Barcode:", result.text);
            onScan(result.text);
          }
        }}
      />
    </div>
  );
};

export default QRScanner;