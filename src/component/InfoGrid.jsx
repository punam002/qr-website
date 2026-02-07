import { RefreshCw, Settings, CheckCircle2 } from "lucide-react";

const InfoGrid = () => {
  return (
    <div className="mt-16 sm:mt-20 lg:mt-24 pt-10 sm:pt-12 lg:pt-14 border-t border-gray-200/60 grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-10 lg:gap-12">
      <div className="text-center space-y-3 sm:space-y-4 p-6 rounded-2xl bg-white/60 border border-gray-100/80 shadow-sm hover:shadow-md transition-shadow">
        <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto shadow-lg shadow-blue-200/50">
          <RefreshCw className="text-white w-7 h-7 sm:w-8 sm:h-8" strokeWidth={2.5} />
        </div>
        <h3 className="font-bold text-gray-900 text-lg sm:text-xl">Instant Results</h3>
        <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
          QR codes are generated locally in your browser for maximum speed and privacy.
        </p>
      </div>
      <div className="text-center space-y-3 sm:space-y-4 p-6 rounded-2xl bg-white/60 border border-gray-100/80 shadow-sm hover:shadow-md transition-shadow">
        <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto shadow-lg shadow-purple-200/50">
          <Settings className="text-white w-7 h-7 sm:w-8 sm:h-8" strokeWidth={2.5} />
        </div>
        <h3 className="font-bold text-gray-900 text-lg sm:text-xl">High Quality</h3>
        <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
          Export high-resolution images up to 1024px suitable for printing and professional use.
        </p>
      </div>
      <div className="text-center space-y-3 sm:space-y-4 p-6 rounded-2xl bg-white/60 border border-gray-100/80 shadow-sm hover:shadow-md transition-shadow">
        <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto shadow-lg shadow-green-200/50">
          <CheckCircle2 className="text-white w-7 h-7 sm:w-8 sm:h-8" strokeWidth={2.5} />
        </div>
        <h3 className="font-bold text-gray-900 text-lg sm:text-xl">Error Resilient</h3>
        <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
          Four levels of error correction ensure your code remains scannable even if slightly damaged.
        </p>
      </div>
    </div>
  );
};

export default InfoGrid;
