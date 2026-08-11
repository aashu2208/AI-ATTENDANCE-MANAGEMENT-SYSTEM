import { useRef, useState } from "react";
import Webcam from "react-webcam";

function TakeAttendance() {
  const webcamRef = useRef(null);

  const [image, setImage] = useState(null);
  const [message, setMessage] = useState("");

  const captureImage = () => {
    const screenshot = webcamRef.current.getScreenshot();

    setImage(screenshot);
    setMessage("Face captured successfully!");
  };

  const retakeImage = () => {
    setImage(null);
    setMessage("");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      {/* Header */}
      <div className="mb-8">

        <h1 className="text-3xl font-bold text-gray-800">
          AI Face Recognition Attendance
        </h1>

        <p className="text-gray-500 mt-2">
          Position your face in front of the camera to mark attendance.
        </p>

      </div>

      {/* Main Card */}
      <div className="bg-white rounded-2xl shadow-lg p-8 max-w-4xl mx-auto">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* Webcam */}
          <div>

            <h2 className="text-xl font-bold mb-4">
              Camera
            </h2>

            <div className="bg-black rounded-xl overflow-hidden">

              {!image ? (
                <Webcam
                  ref={webcamRef}
                  audio={false}
                  screenshotFormat="image/jpeg"
                  videoConstraints={{
                    width: 640,
                    height: 480,
                    facingMode: "user",
                  }}
                  className="w-full"
                />
              ) : (
                <img
                  src={image}
                  alt="Captured face"
                  className="w-full"
                />
              )}

            </div>

          </div>

          {/* Controls */}
          <div className="flex flex-col justify-center">

            <h2 className="text-xl font-bold text-gray-800">
              Attendance Recognition
            </h2>

            <p className="text-gray-500 mt-3">
              Make sure your face is clearly visible and there is enough
              lighting.
            </p>

            {!image ? (

              <button
                onClick={captureImage}
                className="mt-8 bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700"
              >
                📷 Capture Face
              </button>

            ) : (

              <div className="mt-8 space-y-4">

                <button
                  onClick={() => {
                    setMessage("Processing face recognition...");
                  }}
                  className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700"
                >
                  🤖 Recognize Face
                </button>

                <button
                  onClick={retakeImage}
                  className="w-full bg-gray-500 text-white py-3 rounded-lg hover:bg-gray-600"
                >
                  🔄 Retake Photo
                </button>

              </div>

            )}

            {message && (
              <div className="mt-6 bg-blue-50 text-blue-700 p-4 rounded-lg text-center">
                {message}
              </div>
            )}

          </div>

        </div>

      </div>

    </div>
  );
}

export default TakeAttendance; 