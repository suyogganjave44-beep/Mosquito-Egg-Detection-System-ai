import React, { useState, useRef } from 'react';
import { useLocation as useRouterLocation, useNavigate } from 'react-router-dom';
import { Upload, MapPin, AlertCircle, Camera as CameraIcon, X, Check } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { uploadImage, submitReport } from '../../services/firebaseService';
import { ReportType } from '../../types';
import Webcam from 'react-webcam';
import { useLocation } from '../../context/LocationContext';

export function Report() {
  const routerLocation = useRouterLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { location } = useLocation();
  
  const state = routerLocation.state as { image?: string; analysis?: any } | null;
  
  const [image, setImage] = useState<string | null>(state?.image || null);
  const [problemType, setProblemType] = useState<ReportType>('Stagnant Water');
  const [riskLevel, setRiskLevel] = useState<'LOW' | 'MEDIUM' | 'HIGH'>('MEDIUM');
  const [description, setDescription] = useState('');
  const [stagnantWaterVisible, setStagnantWaterVisible] = useState(false);
  const [locationName, setLocationName] = useState(location.city || user?.location || '');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  // Camera State
  const [showCamera, setShowCamera] = useState(false);
  const webcamRef = useRef<any>(null);
  
  const capture = React.useCallback(() => {
    if (webcamRef.current) {
      const imageSrc = webcamRef.current.getScreenshot();
      if (imageSrc) {
        setImage(imageSrc);
        setShowCamera(false);
      }
    }
  }, [webcamRef]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      setError('You must be logged in to submit a report');
      return;
    }
    
    setIsSubmitting(true);
    setError('');
    
    try {
      let photoUrl = '';
      if (image && !image.startsWith('http')) {
        photoUrl = await uploadImage(image, user.uid);
      } else if (image) {
        photoUrl = image;
      }
      
      const riskScore = riskLevel === 'HIGH' ? 85 : riskLevel === 'MEDIUM' ? 50 : 20;

      await submitReport({
        userId: user.uid,
        userName: user.name,
        photoUrl,
        locationName,
        latitude: location.latitude || 18.5204,
        longitude: location.longitude || 73.8567,
        problemType,
        description: `${description} | Visible Stagnant Water: ${stagnantWaterVisible ? 'Yes' : 'No'}`,
        status: 'PENDING',
        riskScore,
        aiObservation: state?.analysis?.observation || `User reported risk level: ${riskLevel}`
      });
      
      setSubmitted(true);
    } catch (err: any) {
      console.warn(err.code || err.message);
      setError('Failed to submit report. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="p-4 md:p-8 max-w-lg mx-auto flex flex-col items-center justify-center text-center space-y-4 min-h-[60vh]">
        <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
          <Check className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900">Report Submitted!</h2>
        <p className="text-slate-600">Thank you for reporting. Our administrative team will verify this location.</p>
        <button 
          onClick={() => navigate('/dashboard')}
          className="mt-6 bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-xl font-medium transition-colors"
        >
          Back to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 max-w-2xl mx-auto space-y-6 pb-24">
      <header>
        <h1 className="text-2xl font-bold text-slate-900">Report Risky Location</h1>
        <p className="text-slate-500">Help community by reporting potential mosquito breeding grounds.</p>
      </header>

      <form onSubmit={handleSubmit} className="bg-white p-4 md:p-6 rounded-2xl shadow-sm border border-slate-100 space-y-6">
        {error && (
          <div className="bg-red-50 text-red-600 p-3 rounded-md text-sm border border-red-200">
            {error}
          </div>
        )}
        
        {/* Image Upload/Preview/Camera */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-700">Photo Evidence</label>
          
          {showCamera ? (
            <div className="relative rounded-xl overflow-hidden bg-black aspect-video">
              {/* @ts-expect-error */}
              <Webcam
                audio={false}
                ref={webcamRef}
                screenshotFormat="image/jpeg"
                videoConstraints={{ facingMode: "environment" }}
                className="w-full h-full object-cover"
              />
              <button 
                type="button"
                onClick={capture}
                className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white text-black px-6 py-2 rounded-full font-bold shadow-lg"
              >
                Capture
              </button>
              <button 
                type="button"
                onClick={() => setShowCamera(false)}
                className="absolute top-2 right-2 bg-black/50 text-white p-2 rounded-full backdrop-blur-sm"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          ) : image ? (
            <div className="relative rounded-xl overflow-hidden bg-slate-100 aspect-video">
              <img src={image} alt="Evidence" className="w-full h-full object-cover" />
              <button 
                type="button"
                onClick={() => setImage(null)}
                className="absolute top-2 right-2 bg-slate-900/50 hover:bg-slate-900/70 text-white px-3 py-1 text-xs rounded-full backdrop-blur-sm"
              >
                Change Photo
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4">
              <button 
                type="button"
                onClick={() => setShowCamera(true)}
                className="border-2 border-slate-200 rounded-xl p-6 flex flex-col items-center justify-center text-slate-600 hover:bg-slate-50 hover:border-green-300 transition-colors"
              >
                <CameraIcon className="w-8 h-8 mb-2 text-green-600" />
                <p className="font-medium text-sm">Take Photo</p>
              </button>
              
              <label className="border-2 border-slate-200 rounded-xl p-6 flex flex-col items-center justify-center text-slate-600 hover:bg-slate-50 hover:border-green-300 transition-colors cursor-pointer">
                <Upload className="w-8 h-8 mb-2 text-blue-600" />
                <p className="font-medium text-sm">Upload Photo</p>
                <input type="file" accept="image/*" className="hidden" onChange={handleFileUpload} />
              </label>
            </div>
          )}
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Problem Type</label>
            <select 
              value={problemType}
              onChange={(e) => setProblemType(e.target.value as ReportType)}
              className="w-full border border-slate-200 rounded-xl p-3 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-shadow bg-white text-slate-900"
            >
              <option>Stagnant Water</option>
              <option>Open Drain</option>
              <option>Water Container</option>
              <option>Water-filled Tire</option>
              <option>Garbage</option>
              <option>Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Risk Level</label>
            <div className="grid grid-cols-3 gap-2">
              <button type="button" onClick={() => setRiskLevel('LOW')} className={`py-2 rounded-lg text-sm font-medium border ${riskLevel === 'LOW' ? 'bg-green-100 border-green-500 text-green-800' : 'bg-slate-50 border-slate-200 text-slate-500'}`}>Low Risk</button>
              <button type="button" onClick={() => setRiskLevel('MEDIUM')} className={`py-2 rounded-lg text-sm font-medium border ${riskLevel === 'MEDIUM' ? 'bg-amber-100 border-amber-500 text-amber-800' : 'bg-slate-50 border-slate-200 text-slate-500'}`}>Medium Risk</button>
              <button type="button" onClick={() => setRiskLevel('HIGH')} className={`py-2 rounded-lg text-sm font-medium border ${riskLevel === 'HIGH' ? 'bg-red-100 border-red-500 text-red-800' : 'bg-slate-50 border-slate-200 text-slate-500'}`}>High Risk</button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Location</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input 
                type="text" 
                value={locationName}
                onChange={(e) => setLocationName(e.target.value)}
                placeholder="e.g. Near park entrance, Kothrud"
                className="w-full border border-slate-200 rounded-xl py-3 pl-10 pr-3 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-shadow text-slate-900"
                required
              />
            </div>
            {location.hasPermission === false && (
              <p className="text-xs text-amber-600 mt-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> Location access denied. Please enter address manually.
              </p>
            )}
          </div>

          <div>
            <label className="flex items-center space-x-3 bg-slate-50 p-4 rounded-xl border border-slate-200 cursor-pointer">
              <input 
                type="checkbox" 
                checked={stagnantWaterVisible}
                onChange={(e) => setStagnantWaterVisible(e.target.checked)}
                className="w-5 h-5 text-green-600 rounded focus:ring-green-500 border-slate-300"
              />
              <span className="text-sm font-medium text-slate-700">Visible stagnant water or breeding area</span>
            </label>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Description (Optional)</label>
            <textarea 
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the issue..."
              className="w-full border border-slate-200 rounded-xl p-3 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-shadow min-h-[100px] resize-y text-slate-900"
            />
          </div>
        </div>

        <button 
          type="submit" 
          disabled={!image || isSubmitting}
          className="w-full bg-green-600 hover:bg-green-700 disabled:opacity-50 disabled:hover:bg-green-600 text-white py-4 rounded-xl font-medium flex items-center justify-center gap-2 transition-colors shadow-lg"
        >
          {isSubmitting ? 'Submitting...' : 'Submit Report'}
        </button>
      </form>
    </div>
  );
}
