import { Link as LinkIcon, Settings, CheckCircle2, RefreshCw } from "lucide-react";

const QrForm = ({ text, setText, size, setSize, level, setLevel, onGenerate }) => {
  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="space-y-2 sm:space-y-3">
        <h2 className="text-3xl sm:text-4xl lg:text-[2.5rem] font-bold text-gray-900 leading-tight">
          Create your QR Code
        </h2>
        <p className="text-sm sm:text-[15px] text-gray-500 leading-relaxed">
          Enter a URL or text below to generate a high-quality QR code instantly.
        </p>
      </div>

      <form onSubmit={onGenerate} className="space-y-5 sm:space-y-6">
        <div className="space-y-2 sm:space-y-3">
          <label className="text-xs sm:text-[13px] font-semibold text-gray-700 flex items-center gap-1.5 sm:gap-2">
            <LinkIcon className="w-3.5 h-3.5 sm:w-[15px] sm:h-[15px] text-indigo-600" strokeWidth={2.5} />
            Content (URL or Text)
          </label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="https://yourwebsite.com"
            className="w-full px-3 sm:px-4 py-3 sm:py-3.5 rounded-xl border border-gray-200 bg-white/80 hover:bg-white focus:bg-white focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100/50 outline-none transition-all resize-none text-gray-700 text-sm sm:text-[14px] placeholder:text-gray-400 shadow-sm min-h-[90px] sm:min-h-[100px]"
            rows="4"
          />
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-5">
          <div className="space-y-2 sm:space-y-3">
            <label className="text-xs sm:text-[13px] font-semibold text-gray-700 flex items-center gap-1.5 sm:gap-2">
              <Settings className="w-3.5 h-3.5 sm:w-[15px] sm:h-[15px] text-indigo-600" strokeWidth={2.5} />
              <span className="hidden sm:inline">Resolution (px)</span>
              <span className="sm:hidden">Size</span>
            </label>
            <select
              value={size}
              onChange={(e) => setSize(Number(e.target.value))}
              className="w-full px-2.5 sm:px-3.5 py-2.5 sm:py-3 rounded-xl border border-gray-200 bg-white/80 hover:bg-white focus:bg-white focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100/50 outline-none cursor-pointer text-gray-700 text-xs sm:text-[14px] font-medium shadow-sm"
            >
              <option value={128}>128 x 128</option>
              <option value={256}>256 x 256</option>
              <option value={512}>512 x 512</option>
              <option value={1024}>1024 x 1024</option>
            </select>
          </div>
          <div className="space-y-2 sm:space-y-3">
            <label className="text-xs sm:text-[13px] font-semibold text-gray-700 flex items-center gap-1.5 sm:gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 sm:w-[15px] sm:h-[15px] text-indigo-600" strokeWidth={2.5} />
              <span className="hidden sm:inline">Error Correction</span>
              <span className="sm:hidden">Quality</span>
            </label>
            <select
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              className="w-full px-2.5 sm:px-3.5 py-2.5 sm:py-3 rounded-xl border border-gray-200 bg-white/80 hover:bg-white focus:bg-white focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100/50 outline-none cursor-pointer text-gray-700 text-xs sm:text-[14px] font-medium shadow-sm"
            >
              <option value="L">Low (7%)</option>
              <option value="M">Medium (15%)</option>
              <option value="Q">Quartile (25%)</option>
              <option value="H">High (30%)</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          disabled={!text.trim()}
          className="w-full py-3 sm:py-4 bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-200 disabled:text-gray-400 text-white text-sm sm:text-[15px] font-semibold rounded-xl sm:rounded-2xl transition-all flex items-center justify-center gap-2 sm:gap-2.5 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
        >
          <RefreshCw className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={2.5} />
          Generate QR Code
        </button>
      </form>
    </div>
  );
};

export default QrForm;

