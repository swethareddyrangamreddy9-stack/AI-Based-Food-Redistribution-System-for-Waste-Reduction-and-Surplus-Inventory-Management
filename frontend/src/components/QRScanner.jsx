import React from "react";
import BarcodeScannerComponent from "react-qr-barcode-scanner";

const QRScanner = ({ onScan }) => {
  return (
    <div className="text-center">
      <BarcodeScannerComponent
        width={400}
        height={300}
        onUpdate={(err, result) => {
          if (result) {
            onScan(result.text);
          }
        }}
      />
    </div>
  );
};

export default QRScanner;