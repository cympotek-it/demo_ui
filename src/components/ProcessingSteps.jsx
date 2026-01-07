import { Upload, Wand2, Box, Download, ArrowRight } from 'lucide-react';

export default function ProcessingSteps({ currentStep = 0 }) {
  const steps = [
    {
      icon: Upload,
      title: 'Upload Image',
      description: 'Drop your 2D image',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Wand2,
      title: 'Apply Style',
      description: 'Choose artistic style',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Box,
      title: 'Generate 3D',
      description: 'AI creates 3D model',
      color: 'from-orange-500 to-red-500',
    },
    {
      icon: Download,
      title: 'Export',
      description: 'Download your creation',
      color: 'from-green-500 to-emerald-500',
    },
  ];

  return (
    <div className="glass rounded-2xl p-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        {steps.map((step, index) => (
          <div key={index} className="flex items-center gap-4 flex-1">
            {/* Step */}
            <div className="flex flex-col items-center text-center">
              <div
                className={`relative w-14 h-14 rounded-2xl bg-gradient-to-br ${step.color} ${
                  index <= currentStep ? 'opacity-100' : 'opacity-30'
                } flex items-center justify-center mb-2 transition-opacity`}
              >
                <step.icon className="w-6 h-6 text-white" />
                {index < currentStep && (
                  <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                )}
                {index === currentStep && (
                  <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-white/20 to-transparent animate-pulse"></div>
                )}
              </div>
              <h4 className={`text-sm font-semibold ${index <= currentStep ? 'text-white' : 'text-gray-500'}`}>
                {step.title}
              </h4>
              <p className={`text-xs ${index <= currentStep ? 'text-gray-400' : 'text-gray-600'}`}>
                {step.description}
              </p>
            </div>

            {/* Arrow connector */}
            {index < steps.length - 1 && (
              <div className="hidden sm:block flex-shrink-0">
                <ArrowRight className={`w-5 h-5 ${index < currentStep ? 'text-primary-400' : 'text-gray-600'}`} />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
