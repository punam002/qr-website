import Header from "./component/Header";
import QrForm from "./component/QrForm";
import QrPreview from "./component/Qrpreview";
import InfoGrid from "./component/InfoGrid";
import Footer from "./component/Footer";
import useQrCoder from "./hooks/UseQrcoder";

function App() {
  const qr = useQrCoder();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/20 to-indigo-50/30 flex flex-col">
      <Header />

      <main className="flex-1 w-full px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start justify-center">
            <div className="w-full lg:w-[500px]">
              <QrForm
                text={qr.text}
                setText={qr.setText}
                size={qr.size}
                setSize={qr.setSize}
                level={qr.level}
                setLevel={qr.setLevel}
                onGenerate={qr.handleGenerate}
                onClear={qr.handleClear}
              />
            </div>

            <div className="w-full lg:w-[500px] flex items-center justify-center">
              <QrPreview
                qrRef={qr.qrRef}
                isGenerated={qr.isGenerated}
                onDownload={qr.handleDownload}
                text={qr.text}
                size={qr.size}
                level={qr.level}
                onShare={qr.handleShare}
                showCopyAlert={qr.showCopyAlert}
              />
            </div>
          </div>

          <InfoGrid />
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;

