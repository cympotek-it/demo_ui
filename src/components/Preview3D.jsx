import { useRef, useState, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, Float, Text3D, Center } from '@react-three/drei';
import { Box, RotateCcw, ZoomIn, ZoomOut, Maximize2, Download, Loader2 } from 'lucide-react';

function ImagePlane({ texture, style }) {
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
      <mesh
        ref={meshRef}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        scale={hovered ? 1.05 : 1}
      >
        <boxGeometry args={[3, 3, 0.3]} />
        <meshStandardMaterial
          color={style?.colors?.[0] || '#0ea5e9'}
          metalness={0.3}
          roughness={0.4}
          emissive={style?.colors?.[1] || '#d946ef'}
          emissiveIntensity={0.1}
        />
      </mesh>
    </Float>
  );
}

function FloatingParticles({ count = 50 }) {
  const particles = useRef();

  useFrame((state) => {
    if (particles.current) {
      particles.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
  });

  return (
    <group ref={particles}>
      {[...Array(count)].map((_, i) => (
        <mesh
          key={i}
          position={[
            (Math.random() - 0.5) * 10,
            (Math.random() - 0.5) * 10,
            (Math.random() - 0.5) * 10,
          ]}
        >
          <sphereGeometry args={[0.02, 8, 8]} />
          <meshBasicMaterial color={i % 2 === 0 ? '#0ea5e9' : '#d946ef'} />
        </mesh>
      ))}
    </group>
  );
}

function Scene({ hasImage, selectedStyle }) {
  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <pointLight position={[-10, -10, -10]} color="#d946ef" intensity={0.5} />

      {hasImage ? (
        <ImagePlane style={selectedStyle} />
      ) : (
        <Center>
          <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
            <mesh>
              <boxGeometry args={[2, 2, 2]} />
              <meshStandardMaterial
                color="#1e1b4b"
                metalness={0.5}
                roughness={0.3}
                wireframe
              />
            </mesh>
          </Float>
        </Center>
      )}

      <FloatingParticles count={30} />
      <OrbitControls
        enableZoom={true}
        enablePan={false}
        minDistance={3}
        maxDistance={10}
        autoRotate={!hasImage}
        autoRotateSpeed={0.5}
      />
      <Environment preset="city" />
    </>
  );
}

function LoadingFallback() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <Loader2 className="w-8 h-8 text-primary-400 animate-spin" />
        <span className="text-sm text-gray-400">Loading 3D preview...</span>
      </div>
    </div>
  );
}

export default function Preview3D({ uploadedImage, selectedStyle, isProcessing }) {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const hasImage = !!uploadedImage;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500/20 to-accent-500/20 flex items-center justify-center">
            <Box className="w-5 h-5 text-primary-400" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">3D Preview</h2>
            <p className="text-sm text-gray-400">
              {hasImage ? 'Interactive 3D model preview' : 'Upload an image to see preview'}
            </p>
          </div>
        </div>

        {hasImage && (
          <div className="flex items-center gap-2">
            <button className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors">
              <ZoomOut className="w-4 h-4" />
            </button>
            <button className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors">
              <ZoomIn className="w-4 h-4" />
            </button>
            <button className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors">
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              onClick={() => setIsFullscreen(!isFullscreen)}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      <div className={`gradient-border rounded-2xl overflow-hidden ${isFullscreen ? 'fixed inset-4 z-50' : ''}`}>
        <div className={`canvas-container bg-slate-900/50 ${isFullscreen ? 'h-full' : 'h-64 sm:h-80'}`}>
          <Suspense fallback={<LoadingFallback />}>
            <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
              <Scene hasImage={hasImage} selectedStyle={selectedStyle} />
            </Canvas>
          </Suspense>

          {isProcessing && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <div className="flex flex-col items-center gap-3">
                <div className="w-16 h-16 rounded-full border-4 border-primary-500/30 border-t-primary-500 animate-spin"></div>
                <span className="text-sm text-gray-300">Generating 3D model...</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {hasImage && !isProcessing && (
        <div className="flex flex-wrap gap-3">
          <button className="flex-1 sm:flex-none px-6 py-3 rounded-xl bg-gradient-to-r from-primary-500 to-accent-500 text-white font-medium hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
            <Download className="w-4 h-4" />
            Download 3D Model
          </button>
          <button className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-medium hover:bg-white/10 transition-colors">
            Export Options
          </button>
        </div>
      )}
    </div>
  );
}
