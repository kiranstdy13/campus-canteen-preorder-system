import { useEffect, useRef, useState } from "react";

import axios from "axios";

import { Html5Qrcode } from "html5-qrcode";

function QRScanner() {

  const [message, setMessage] = useState("");

  const scannerRef = useRef(null);

  const isScanningRef = useRef(false);

  useEffect(() => {

    const startScanner = async () => {

      try {

        // CREATE SCANNER
        const html5QrCode = new Html5Qrcode("reader");

        scannerRef.current = html5QrCode;

        // GET CAMERAS
        const cameras = await Html5Qrcode.getCameras();

        if (!cameras || cameras.length === 0) {

          setMessage("No Camera Found");

          return;

        }

        // FIRST CAMERA
        const cameraId = cameras[0].id;

        // START CAMERA
        await html5QrCode.start(

          cameraId,

          {

            fps: 10,

            qrbox: {
              width: 300,
              height: 300,
            },

            aspectRatio: 1.0,

          },

          // SUCCESS
          async (decodedText) => {

            // PREVENT MULTIPLE SCANS
            if (isScanningRef.current) return;

            isScanningRef.current = true;

            try {

              const res = await axios.post(

                "http://localhost:5000/api/orders/verify",

                {
                  qrCode: decodedText,
                }

              );

              setMessage(res.data.message);

              // SAFE STOP
              if (
                scannerRef.current &&
                scannerRef.current.isScanning
              ) {

                await scannerRef.current.stop();

              }

            } catch (error) {

              setMessage(

                error.response?.data?.message ||

                "Verification Failed"

              );

              isScanningRef.current = false;

            }

          },

          // IGNORE FRAME ERRORS
          () => {}

        );

      } catch (error) {

        console.log(error);

        setMessage("Camera Access Failed");

      }

    };

    startScanner();

    // CLEANUP
    return () => {

      const stopScanner = async () => {

        try {

          if (
            scannerRef.current &&
            scannerRef.current.isScanning
          ) {

            await scannerRef.current.stop();

          }

        } catch (error) {

          console.log("Scanner already stopped");

        }

      };

      stopScanner();

    };

  }, []);

  return (

    <div className="min-h-screen bg-orange-50 flex items-center justify-center p-6">

      <div className="bg-white p-10 rounded-3xl shadow-xl text-center w-full max-w-2xl">

        <h1 className="text-4xl font-bold text-orange-500 mb-8">

          QR Scanner

        </h1>

        {/* CAMERA */}
        <div className="flex justify-center">

          <div
            id="reader"
            style={{
              width: "500px",
              minHeight: "500px",
            }}
          ></div>

        </div>

        {/* MESSAGE */}
        {message && (

          <div className="mt-8">

            <p className="text-2xl font-bold text-green-500">

              {message}

            </p>

          </div>

        )}

      </div>

    </div>

  );

}

export default QRScanner;