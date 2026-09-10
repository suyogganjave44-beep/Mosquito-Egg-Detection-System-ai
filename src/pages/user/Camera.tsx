import React, { useRef, useState, useCallback } from 'react';
import Webcam from 'react-webcam';
import { Camera as CameraIcon, Upload, RotateCcw, Check, AlertTriangle, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function Camera() {
  const webcamRef = useRef<any>(null);
  const [imgSrc, setImgSrc] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<{
    observation: string;
    potential: string;
    confidence: string;
    evidence: string[];
  } | null>(null);
  
  const navigate = useNavigate();

  const capture = useCallback(() => {
    const imageSrc = webcamRef.current?.getScreenshot();
    if (imageSrc) setImgSrc(imageSrc);
  }, [webcamRef]);

  const analyzeImage = () => {
    setIsAnalyzing(true);
    // Simulate AI Analysis
    setTimeout(() => {
      setAnalysisResult({
        observation: "Stagnant water detected in a small puddle with debris.",
        potential: "HIGH",
        confidence: "87%",
        evidence: ["Stagnant water", "Possible breeding container (plastic cup)"]
      });
      setIsAnalyzing(false);
    }, 2000);
  };

  const handleReport = () => {
    // Navigate to report page, passing the image and analysis (in a real app, via state or context)
    navigate('/report', { state: { image: imgSrc, analysis: analysisResult } });
  };

  return (
    <div className="p-4 md:p-8 max-w-2xl mx-auto space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-slate-900">Scan Area</h1>
        <p className="text-slate-500">Capture or upload an image for AI breeding risk analysis.</p>
      </header>

      <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        {!imgSrc ? (
          <div className="relative rounded-xl overflow-hidden bg-slate-900 aspect-video flex items-center justify-center">
            {/* @ts-expect-error */}
              <Webcam
              audio={false}
              ref={webcamRef}
              screenshotFormat="image/jpeg"
              videoConstraints={{ facingMode: "environment" }}
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-4">
              <button 
                onClick={capture}
                className="w-16 h-16 bg-white rounded-full border-4 border-green-500 flex items-center justify-center shadow-lg hover:scale-105 transition-transform"
              >
                <CameraIcon className="w-8 h-8 text-green-600" />
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="relative rounded-xl overflow-hidden aspect-video">
              <img src={imgSrc} alt="Captured" className="w-full h-full object-cover" />
              <button 
                onClick={() => { setImgSrc(null); setAnalysisResult(null); }}
                className="absolute top-4 right-4 bg-slate-900/50 hover:bg-slate-900/70 text-white p-2 rounded-full backdrop-blur-sm transition-colors"
              >
                <RotateCcw className="w-5 h-5" />
              </button>
            </div>

            {!analysisResult && !isAnalyzing && (
              <button 
                onClick={analyzeImage}
                className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-medium flex items-center justify-center gap-2 transition-colors"
              >
                Analyze Image
              </button>
            )}

            {isAnalyzing && (
              <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 flex flex-col items-center justify-center py-12">
                <Loader2 className="w-10 h-10 text-green-600 animate-spin mb-4" />
                <p className="text-slate-600 font-medium animate-pulse">AI is analyzing image...</p>
                <p className="text-xs text-slate-400 mt-2">Looking for stagnant water and containers.</p>
              </div>
            )}

            {analysisResult && (
              <div className="bg-amber-50 p-4 rounded-xl border border-amber-200 space-y-4">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-6 h-6 text-amber-600 shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-amber-900">Analysis Complete (DEMO)</h3>
                    <p className="text-sm text-amber-800 mt-1">{analysisResult.observation}</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-amber-200/50">
                  <div>
                    <p className="text-xs text-amber-700/70 uppercase font-semibold">Breeding Potential</p>
                    <p className="text-lg font-bold text-amber-900">{analysisResult.potential}</p>
                  </div>
                  <div>
                    <p className="text-xs text-amber-700/70 uppercase font-semibold">AI Confidence</p>
                    <p className="text-lg font-bold text-amber-900">{analysisResult.confidence}</p>
                  </div>
                </div>

                <div>
                  <p className="text-xs text-amber-700/70 uppercase font-semibold mb-2">Detected Evidence</p>
                  <ul className="space-y-1">
                    {analysisResult.evidence.map((item, i) => (
                      <li key={i} className="text-sm text-amber-800 flex items-center gap-2">
                        <Check className="w-4 h-4 text-amber-600" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <button 
                  onClick={handleReport}
                  className="w-full bg-amber-600 hover:bg-amber-700 text-white py-3 rounded-xl font-medium flex items-center justify-center gap-2 transition-colors mt-4"
                >
                  Report This Location
                </button>
              </div>
            )}
          </div>
        )}

        {!imgSrc && (
          <div className="mt-4 flex justify-center">
            <button className="flex items-center gap-2 text-slate-500 hover:text-slate-700 font-medium px-4 py-2">
              <Upload className="w-5 h-5" />
              Upload Photo Instead
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
