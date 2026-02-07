import { useState, useRef, useEffect } from "react";

const useQrCoder = () => {
  const [text, setText] = useState("");
  const [size, setSize] = useState(256);
  const [level, setLevel] = useState("H");
  const [isGenerated, setIsGenerated] = useState(false);
  const [showCopyAlert, setShowCopyAlert] = useState(false);
  const qrRef = useRef(null);

  // Load external QR library
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js";
    script.async = true;
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const handleGenerate = (e) => {
    e.preventDefault();
    if (text.trim()) {
      setIsGenerated(true);
    }
  };

  const handleDownload = () => {
    const canvas = qrRef.current.querySelector("canvas");
    if (!canvas) return;

    const url = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.download = `qrcode-${Date.now()}.png`;
    link.href = url;
    link.click();
  };

  const handleClear = () => {
    setText("");
    setIsGenerated(false);
  };

  const handleShare = () => {
    setShowCopyAlert(true);
    setTimeout(() => setShowCopyAlert(false), 2000);
  };

  return {
    text,
    setText,
    size,
    setSize,
    level,
    setLevel,
    isGenerated,
    showCopyAlert,
    qrRef,
    handleGenerate,
    handleDownload,
    handleClear,
    handleShare,
  };
};

export default useQrCoder;
