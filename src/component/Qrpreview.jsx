import { Download, Share2, QrCode } from "lucide-react";
import { useEffect } from "react";

const QRCodeLib = ({ value, size, level, canvasRef }) => {
  useEffect(() => {
    if (window.QRCode && canvasRef.current) {
      canvasRef.current.innerHTML = "";
      new window.QRCode(canvasRef.current, {
        text: value || "https://google.com",
        width: size,
        height: size,
        colorDark: "#000000",
        colorLight: "#ffffff",
        correctLevel: window.QRCode.CorrectLevel[level || "H"],
      });
    }
  }, [value, size, level, canvasRef]);

  return (
    <div
      ref={canvasRef}
      className="flex items-center justify-center"
    />
  );
};

const QrPreview = ({ qrRef, isGenerated, onDownload, text, size, level, onShare, showCopyAlert }) => {
  return (
    <div className="flex items-center justify-center w-full">
      <div className="w-full max-w-[450px] aspect-square bg-white/60 backdrop-blur-sm rounded-[2.5rem] border border-gray-200/60 shadow-2xl shadow-blue-200/30 flex items-center justify-center p-10 lg:p-12">
        {isGenerated && text ? (
          <div className="flex items-center justify-center w-full h-full">
            <QRCodeLib
              value={text}
              size={size > 300 ? 300 : size}
              level={level}
              canvasRef={qrRef}
            />
          </div>
        ) : (
          <div className="text-center space-y-4 sm:space-y-6">
            <div className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 bg-gray-100/90 rounded-xl sm:rounded-2xl lg:rounded-[1.5rem] flex items-center justify-center mx-auto">
              <QrCode className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 text-gray-300" strokeWidth={1.5} />
            </div>
            <p className="text-gray-400 font-medium text-sm sm:text-[15px]">
              Your QR code will appear here
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default QrPreview;

