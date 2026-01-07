import { useState, useRef } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ImageUpload from './components/ImageUpload';
import StyleSelector from './components/StyleSelector';
import Preview3D from './components/Preview3D';
import ProcessingSteps from './components/ProcessingSteps';
import BundleRecommendations from './components/BundleRecommendations';
import ShowcaseGallery from './components/ShowcaseGallery';
import Footer from './components/Footer';
import { Sparkles, Zap, Shield, Cpu } from 'lucide-react';

function App() {
  const [uploadedImage, setUploadedImage] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const createSectionRef = useRef(null);

  const handleImageUpload = (imageData) => {
    setUploadedImage(imageData);
  };

  const handleClearImage = () => {
    setUploadedImage(null);
    setSelectedStyle(null);
  };

  const handleStyleSelect = (style) => {
    setSelectedStyle(style);
    if (uploadedImage) {
      setIsProcessing(true);
      setTimeout(() => setIsProcessing(false), 2000);
    }
  };

  const handleGetStarted = () => {
    createSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const getCurrentStep = () => {
    if (!uploadedImage) return 0;
    if (!selectedStyle) return 1;
    if (isProcessing) return 2;
    return 3;
  };

  const features = [
    {
      icon: Sparkles,
      title: 'AI Style Transfer',
      description: 'Multiple artistic styles powered by advanced AI models',
      color: 'from-primary-500 to-cyan-500',
    },
    {
      icon: Zap,
      title: 'Real-time Preview',
      description: 'See your 3D model come to life instantly',
      color: 'from-yellow-500 to-orange-500',
    },
    {
      icon: Shield,
      title: 'High Quality Export',
      description: 'Export in multiple formats: OBJ, FBX, GLTF, and more',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: Cpu,
      title: 'GPU Accelerated',
      description: 'Fast processing with cloud GPU infrastructure',
      color: 'from-purple-500 to-pink-500',
    },
  ];

  return (
    <div className="min-h-screen text-white">
      <Header />

      {/* Hero Section */}
      <HeroSection onGetStarted={handleGetStarted} />

      {/* Features */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="glass rounded-2xl p-6 hover:bg-white/10 transition-colors group"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Create Section */}
      <section id="create" ref={createSectionRef} className="py-16 px-4">
        <div className="max-w-7xl mx-auto space-y-12">
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Create Your <span className="gradient-text">3D Masterpiece</span>
            </h2>
            <p className="text-gray-400">
              Upload an image, choose a style, and watch the magic happen.
              Our AI will transform your 2D image into a stunning 3D model.
            </p>
          </div>

          {/* Processing Steps */}
          <ProcessingSteps currentStep={getCurrentStep()} />

          {/* Main Creator Grid */}
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Left Column - Upload & Style */}
            <div className="space-y-8">
              <ImageUpload
                onImageUpload={handleImageUpload}
                uploadedImage={uploadedImage}
                onClear={handleClearImage}
              />

              {uploadedImage && (
                <StyleSelector
                  selectedStyle={selectedStyle}
                  onStyleSelect={handleStyleSelect}
                />
              )}
            </div>

            {/* Right Column - 3D Preview */}
            <div className="lg:sticky lg:top-24 h-fit">
              <Preview3D
                uploadedImage={uploadedImage}
                selectedStyle={selectedStyle}
                isProcessing={isProcessing}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Bundle Recommendations */}
      <section className="py-16 px-4 bg-gradient-to-b from-transparent via-slate-900/50 to-transparent">
        <div className="max-w-7xl mx-auto">
          <BundleRecommendations uploadedImage={uploadedImage} />
        </div>
      </section>

      {/* Showcase Gallery */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <ShowcaseGallery />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="gradient-border rounded-3xl p-8 sm:p-12">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center mx-auto mb-6">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready to Transform Your Images?
            </h2>
            <p className="text-gray-400 mb-8 max-w-xl mx-auto">
              Join thousands of creators who are already using our AI-powered platform
              to create stunning 3D art from their images.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={handleGetStarted}
                className="px-8 py-4 rounded-xl bg-gradient-to-r from-primary-500 to-accent-500 text-white font-semibold text-lg hover:opacity-90 transition-opacity"
              >
                Start Creating for Free
              </button>
              <button className="px-8 py-4 rounded-xl bg-white/5 border border-white/10 text-white font-semibold text-lg hover:bg-white/10 transition-colors">
                View Pricing
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default App;
