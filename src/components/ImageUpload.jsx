import { useState, useCallback } from 'react';
import { Upload, Image as ImageIcon, X, Sparkles, RefreshCw } from 'lucide-react';

export default function ImageUpload({ onImageUpload, uploadedImage, onClear }) {
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files.length > 0 && files[0].type.startsWith('image/')) {
      processFile(files[0]);
    }
  }, []);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const processFile = (file) => {
    setIsProcessing(true);
    const reader = new FileReader();
    reader.onload = (e) => {
      setTimeout(() => {
        onImageUpload(e.target.result);
        setIsProcessing(false);
      }, 800); // Simulate processing
    };
    reader.readAsDataURL(file);
  };

  if (uploadedImage) {
    return (
      <div className="relative group">
        <div className="gradient-border p-1 rounded-2xl">
          <div className="relative overflow-hidden rounded-xl">
            <img
              src={uploadedImage}
              alt="Uploaded"
              className="w-full h-64 sm:h-80 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <span className="text-white text-sm font-medium">Original Image</span>
                <div className="flex gap-2">
                  <button
                    onClick={onClear}
                    className="p-2 rounded-lg bg-white/20 hover:bg-white/30 text-white transition-colors"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                  <button
                    onClick={onClear}
                    className="p-2 rounded-lg bg-red-500/80 hover:bg-red-500 text-white transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute -bottom-3 left-1/2 -translate-x-1/2">
          <div className="px-4 py-1 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 text-white text-xs font-medium flex items-center gap-1">
            <Sparkles className="w-3 h-3" />
            Ready for transformation
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`upload-zone relative border-2 border-dashed rounded-2xl p-8 sm:p-12 text-center cursor-pointer ${
        isDragging ? 'dragging border-accent-500' : 'border-gray-600 hover:border-primary-500'
      } ${isProcessing ? 'processing' : ''}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={() => document.getElementById('file-input').click()}
    >
      <input
        type="file"
        id="file-input"
        className="hidden"
        accept="image/*"
        onChange={handleFileChange}
      />

      <div className="flex flex-col items-center gap-4">
        <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-500/20 to-accent-500/20 flex items-center justify-center ${isProcessing ? 'animate-pulse' : ''}`}>
          {isProcessing ? (
            <RefreshCw className="w-10 h-10 text-primary-400 animate-spin" />
          ) : isDragging ? (
            <ImageIcon className="w-10 h-10 text-accent-400" />
          ) : (
            <Upload className="w-10 h-10 text-primary-400" />
          )}
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white mb-1">
            {isProcessing ? 'Processing...' : isDragging ? 'Drop your image here' : 'Upload your image'}
          </h3>
          <p className="text-sm text-gray-400">
            {isProcessing
              ? 'Analyzing your image for best results'
              : 'Drag and drop or click to browse. PNG, JPG up to 10MB'
            }
          </p>
        </div>

        {!isProcessing && !isDragging && (
          <button className="mt-2 px-6 py-2 rounded-lg bg-gradient-to-r from-primary-500 to-accent-500 text-white text-sm font-medium hover:opacity-90 transition-opacity">
            Choose File
          </button>
        )}
      </div>

      {/* Decorative elements */}
      <div className="absolute top-4 right-4 w-20 h-20 bg-primary-500/10 rounded-full blur-2xl"></div>
      <div className="absolute bottom-4 left-4 w-16 h-16 bg-accent-500/10 rounded-full blur-2xl"></div>
    </div>
  );
}
