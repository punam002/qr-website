import { QrCode } from "lucide-react";

const Header = () => (
  <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm w-full">
    <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 h-16 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="bg-indigo-600 p-2 rounded-xl flex items-center justify-center">
          <QrCode className="text-white w-5 h-5" strokeWidth={2.5} />
        </div>
        <h1 className="font-bold text-xl tracking-tight text-gray-900">
          QR<span className="text-indigo-600">Gen</span>
        </h1>
      </div>
      <div className="flex gap-4 items-center">
        <span className="text-sm font-medium text-gray-500">Fast. Secure. Simple.</span>
      </div>
    </div>
  </nav>
);

export default Header;

