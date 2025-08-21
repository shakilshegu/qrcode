import React, { useState, useRef } from "react";
import { QRCodeCanvas } from "qrcode.react";

export default function QrGenerator() {
  const [url, setUrl] = useState("");
  const [qrValue, setQrValue] = useState("");
  const qrRef = useRef(null);

  const handleGenerate = () => {
    if (url.trim()) {
      setQrValue(url.trim());
    }
  };

  const handleDownload = () => {
    const canvas = qrRef.current.querySelector("canvas");
    const pngUrl = canvas
      .toDataURL("image/png")
      .replace("image/png", "image/octet-stream");

    const downloadLink = document.createElement("a");
    downloadLink.href = pngUrl;
    downloadLink.download = "google-review-qr.png";
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 px-4">
      <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-md">
        <h2 className="text-2xl font-bold text-gray-800 text-center mb-4">Hello shuaib</h2>
        <h2 className="text-2xl font-bold text-gray-800 text-center mb-4">
          Google Review QR Code Generator
        </h2>

        <input
          type="text"
          placeholder="Enter your Google review URL"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />

        <button
          onClick={handleGenerate}
          className="w-full mt-4 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition"
        >
          Generate QR Code
        </button>

        {qrValue && (
          <div className="flex flex-col items-center mt-6">
            <div ref={qrRef} className="bg-white p-4 rounded-lg shadow">
              <QRCodeCanvas value={qrValue} size={200} includeMargin={true} />
            </div>
            <p className="mt-3 text-sm text-gray-600 break-all text-center">
              {qrValue}
            </p>

            <button
              onClick={handleDownload}
              className="mt-4 bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition"
            >
              Download PNG
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
