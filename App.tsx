import React, { useState, useEffect, useCallback, DragEvent } from 'react';

// --- TYPE DEFINITIONS ---
// This interface matches the structure of our Flask API's JSON response
interface PredictionResult {
  species: string;
  confidence: number;
}


// --- UI HELPER COMPONENTS ---
// These components are well-written and do not need any changes.

const LeafIcon = () => (
  // Your LeafIcon SVG code here...
  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 inline-block text-[#4A6A54]" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.043 5.793a.75.75 0 011.06-.106l4.25 3.5a.75.75 0 01-.106 1.06l-4.25 3.5a.75.75 0 01-1.166-.954L12.553 10 8.877 6.859a.75.75 0 01.166-1.066z" clipRule="evenodd" />
    <path d="M15.59 12.562c-1.393.38-2.69.21-3.803-.525l.38-1.898c1.11.734 2.41.905 3.804.525l-.38 1.898zM4.41 7.438c1.393-.38 2.69-.21 3.803.525l-.38 1.898C6.723 9.127 5.423 8.956 4.03 9.333l.38-1.895z" />
    <path fillRule="evenodd" d="M10 2c3.54 0 6.554 2.223 7.697 5.252.24.639-.335 1.248-.99 1.248H3.293c-.655 0-1.23-.61-.99-1.248C3.446 4.223 6.46 2 10 2zM3.442 12.25c.29.776.994 1.25 1.81 1.25h9.496c.816 0 1.52-.474 1.81-1.25-.436.495-1.03.85-1.81.85H5.252c-.78 0-1.374-.355-1.81-.85z" clipRule="evenodd" />
  </svg>
);

const Spinner = () => (
  // Your Spinner SVG code here...
  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w.org/2000/svg" fill="none" viewBox="0 0 24 24">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
  </svg>
);

interface ResultBarProps {
  confidence: number;
}

const ResultBar: React.FC<ResultBarProps> = ({ confidence }) => {
  const width = `${Math.max(0, Math.min(100, confidence))}%`;
  return (
    <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700">
      <div className="bg-[#4A6A54] h-2.5 rounded-full transition-all duration-1000 ease-out" style={{ width }}></div>
    </div>
  );
};

interface ImageUploaderProps {
    onFileChange: (file: File) => void;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onFileChange }) => {
    const [isDragging, setIsDragging] = useState(false);

    const handleDragEnter = (e: DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    };
    const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    };
    const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation(); // Necessary to allow drop
    };
    const handleDrop = (e: DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            const file = e.dataTransfer.files[0];
            if (file.type.startsWith('image/')) {
                onFileChange(file);
            }
            e.dataTransfer.clearData();
        }
    };

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            const file = e.target.files[0];
             if (file.type.startsWith('image/')) {
                onFileChange(file);
            }
        }
    };

    const borderStyle = isDragging ? 'border-solid border-[#4A6A54]' : 'border-dashed border-gray-400';

    return (
        <div 
            className={`w-full p-8 text-center bg-white/30 rounded-lg cursor-pointer transition-all duration-300 ${borderStyle} border-2`}
            onDragEnter={handleDragEnter}
            onDragLeave={handleDragLeave}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            onClick={() => document.getElementById('file-upload')?.click()}
        >
            <input type="file" id="file-upload" className="hidden" accept="image/*" onChange={handleFileSelect} />
            <p className="text-stone-700">Click to upload or drag & drop</p>
            <p className="text-xs text-stone-500 mt-1">PNG, JPG, WEBP, etc.</p>
        </div>
    );
};

interface ResultDisplayProps {
  result: PredictionResult;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ result }) => (
  <div className="w-full text-left space-y-4">
    <div>
      <h3 className="text-sm font-medium text-stone-600">Predicted Species</h3>
      <p className="text-2xl font-bold text-stone-800">{result.species}</p>
    </div>
    <div>
      <h3 className="text-sm font-medium text-stone-600">Confidence</h3>
      <div className="flex items-center gap-4">
        <div className="w-full">
            <ResultBar confidence={result.confidence} />
        </div>
        <p className="text-xl font-semibold text-stone-800 w-24 text-right">{result.confidence.toFixed(2)}%</p>
      </div>
    </div>
  </div>
);


// --- MAIN APP COMPONENT ---
export default function App() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [predictionResult, setPredictionResult] = useState<PredictionResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!selectedFile) {
      setPreviewUrl(null);
      return;
    }
    const objectUrl = URL.createObjectURL(selectedFile);
    setPreviewUrl(objectUrl);
    // free memory when ever this component is unmounted
    return () => URL.revokeObjectURL(objectUrl);
  }, [selectedFile]);

  const handleFileChange = useCallback((file: File) => {
    setSelectedFile(file);
    setPredictionResult(null);
    setError(null);
  }, []);

  // --- THIS IS THE MODIFIED FUNCTION ---
  const handleClassify = async () => {
    // Guard clause: Do nothing if no file is selected or if we're already loading.
    if (!selectedFile || isLoading) return;

    setIsLoading(true);
    setPredictionResult(null);
    setError(null);
    
    // Create a FormData object to hold the file for the POST request.
    const formData = new FormData();
    formData.append('file', selectedFile); // The key 'file' MUST match the Flask API.

    try {
      // Send the request to your local Flask API.
      const response = await fetch('https://ehsanulhaque92-house-plant-api.hf.space/predict', {
        method: 'POST',
        body: formData,
      });

      // Check if the network response is successful.
      if (!response.ok) {
        throw new Error(`API request failed: ${response.status} ${response.statusText}`);
      }

      // Parse the JSON data from the API's response.
      const data = await response.json();

      // Check the 'status' field in the JSON data.
      if (data.status === 'success') {
        // Update the state with the prediction from the API.
        // We parse the confidence string back into a number.
        setPredictionResult({
          species: data.prediction.species,
          confidence: parseFloat(data.prediction.confidence),
        });
      } else {
        // If the API handled an error, display its message.
        throw new Error(data.message || 'The API returned an error.');
      }
    } catch (err) {
        console.error("Classification error:", err);
        const errorMessage = (err instanceof Error) ? err.message : "An unknown error occurred.";
        setError(`Failed to identify plant. ${errorMessage}`);
    } finally {
      // This block will run whether the request succeeds or fails.
      setIsLoading(false);
    }
  };

  const handleReset = () => {
      setSelectedFile(null);
      setPreviewUrl(null);
      setPredictionResult(null);
      setError(null);
      setIsLoading(false);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 bg-black/30 font-sans" style={{backgroundImage: "url('/background.jpg')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
      <main className="w-full max-w-md mx-auto">
        <div className="bg-stone-50/70 backdrop-blur-xl rounded-2xl shadow-2xl p-8 space-y-6">
          <header className="text-center">
            <h1 className="text-3xl font-bold text-stone-800 flex items-center justify-center gap-2">
              <LeafIcon /> Plant Identifier
            </h1>
            <p className="text-stone-600 mt-2">Upload an image to discover your plant's species.</p>
          </header>

          <div className="flex flex-col items-center justify-center space-y-4">
            {!previewUrl ? (
                <ImageUploader onFileChange={handleFileChange} />
            ) : (
                <div className="w-full flex flex-col items-center space-y-4">
                    <img src={previewUrl} alt="Selected plant" className="w-full h-64 object-cover rounded-lg shadow-md" />
                     <button
                        onClick={handleReset}
                        className="text-sm text-stone-500 hover:text-stone-800 transition-colors"
                     >
                        Remove Image
                     </button>
                </div>
            )}
             <button
                onClick={handleClassify}
                disabled={!selectedFile || isLoading}
                className="w-full flex items-center justify-center bg-[#C87E6A] text-white font-bold py-3 px-4 rounded-lg shadow-md hover:bg-[#B97260] disabled:bg-gray-400 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105"
             >
                {isLoading ? <Spinner /> : 'Classify Plant'}
             </button>
          </div>
          
          {error && <div className="text-red-600 bg-red-100 p-3 rounded-lg text-center">{error}</div>}

          <div className={`transition-all duration-700 ease-in-out ${predictionResult ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'} ${!predictionResult && 'h-0 overflow-hidden'}`}>
             {predictionResult && (
                <>
                    <hr className="my-6 border-t border-stone-300" />
                    <ResultDisplay result={predictionResult} />
                </>
             )}
          </div>

        </div>
      </main>
    </div>
  );
}