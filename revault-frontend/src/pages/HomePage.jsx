import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Lock, Zap, ArrowRight, CheckCircle } from 'lucide-react';
import Orb from '../components/effects/Orb';
import Shuffle from '../components/effects/Shuffle';
import BounceCards from '../components/effects/BounceCards';
import GradientText from '../components/effects/GradientText';

const HomePage = () => {
  const navigate = useNavigate();
  const containerRef = useRef(null);

  const features = [
    {
      icon: Shield,
      title: 'Military-Grade Encryption',
      description: 'AES-256 encryption ensures your digital assets remain secure',
    },
    {
      icon: Lock,
      title: 'Blockchain Verified',
      description: 'Every transaction recorded on the blockchain for transparency',
    },
    {
      icon: Zap,
      title: 'Instant Transfer',
      description: 'Secure asset transfer in seconds with automated escrow',
    },
  ];

  const stats = [
    { value: '10K+', label: 'Assets Traded' },
    { value: '5K+', label: 'Verified Users' },
    { value: '99.9%', label: 'Uptime' },
    { value: '$2M+', label: 'Volume' },
  ];

  const showcaseImages = [
    '/showcase/marketplace.svg',
    '/showcase/listing.svg',
    '/showcase/admin.svg',
    '/showcase/transactions.svg',
    '/showcase/profile.svg',
  ];

  const showcaseTransforms = [
    'rotate(6deg) translate(-160px)',
    'rotate(-3deg) translate(-80px)',
    'rotate(4deg)',
    'rotate(-6deg) translate(80px)',
    'rotate(5deg) translate(160px)',
  ];

  return (
    <div className="min-h-screen bg-black text-white p-4 md:p-8">
      {/* Main Container with Border and Notch */}
      <div ref={containerRef} className="relative min-h-screen bg-black rounded-[40px] border-4 border-white overflow-hidden">
        
        {/* Notch at Top Center */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1 z-50">
          <div className="bg-black border-4 border-white border-t-0 rounded-b-[40px] px-12 py-3">
            <GradientText
              colors={['#40ffaa', '#4079ff', '#40ffaa', '#4079ff', '#40ffaa']}
              animationSpeed={3}
              pauseOnHover={true}
              className="font-thunder text-3xl md:text-4xl lg:text-5xl font-black tracking-wider"
            >
              ReVault
            </GradientText>
          </div>
        </div>

      {/* Hero Section */}
      <div className="relative min-h-screen flex items-center px-8 py-16 overflow-hidden z-10">
        <div className="relative max-w-7xl mx-auto w-full z-20">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            {/* LEFT SIDE - Content */}
            <div className="space-y-8">
              <div className="space-y-6">
                <h1 className="font-thunder text-5xl md:text-7xl lg:text-8xl font-black leading-tight tracking-tight">
                  <span className="text-white">Buy. Sell.</span>
                  <br />
                  <span className="text-blue-500">Securely.</span>
                </h1>
                
                <h2 className="font-thunder text-xl md:text-2xl lg:text-3xl font-medium text-gray-300 leading-relaxed">
                  The encrypted marketplace for digital assets.
                </h2>
                
                <p className="font-gotham text-base md:text-lg text-gray-400 max-w-lg leading-relaxed font-light">
                  Because your assets deserve more than a marketplace — they deserve a vault
                </p>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => navigate('/marketplace')}
                  className="font-gotham bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-blue-500/25 transform hover:scale-105"
                >
                  Explore Marketplace
                </button>
                {/* Animated Get Started Button */}
                <div className="relative group cursor-pointer">
                  <div className="relative w-64 h-14 overflow-hidden rounded-xl bg-black z-10 border-2 border-blue-400 group-hover:border-cyan-400 transition-all duration-300">
                    {/* Sliding shine effect */}
                    <div className="absolute z-10 -translate-x-44 group-hover:translate-x-[30rem] ease-in-out transition-all duration-700 h-full w-44 bg-gradient-to-r from-blue-400 to-cyan-300 opacity-60 -skew-x-12"></div>

                    {/* Button content */}
                    <div className="absolute inset-1 rounded-xl bg-black z-[1]">
                      <button
                        onClick={() => navigate('/auth')}
                        className="font-gotham font-semibold text-lg h-full w-full rounded-xl bg-black text-blue-400 hover:text-white transition-all duration-300 active:scale-90 active:bg-blue-500/30 transform flex items-center justify-center"
                      >
                        Get Started
                      </button>
                    </div>
                    
                    {/* Animated glow effect */}
                    <div className="absolute -inset-1 duration-1000 group-hover:animate-pulse bg-gradient-to-r from-blue-400 to-cyan-400 blur-lg opacity-40 group-hover:opacity-70 transition-opacity"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE - Product Cards with Orb Background */}
            <div className="relative">
              {/* Orb Background - Positioned behind cards, larger to encircle all cards */}
              <div className="absolute -inset-20 w-full h-full scale-[1.8] pointer-events-auto translate-x-16 translate-y-20">
                <Orb
                  hoverIntensity={0.8}
                  rotateOnHover={true}
                  hue={0}
                  forceHoverState={false}
                />
              </div>
              
              <div className="relative z-10 grid grid-cols-2 gap-4 pointer-events-none">
                {/* Card 1 */}
                <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-6 hover:border-blue-500/50 transition-all duration-300">
                  <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center mb-4">
                    <Shield className="text-blue-400" size={24} />
                  </div>
                  <h3 className="font-thunder text-white font-semibold mb-2">Encrypted Assets</h3>
                  <p className="font-gotham text-gray-400 text-sm">Military-grade encryption for your digital assets</p>
                </div>

                {/* Card 2 */}
                <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-6 hover:border-blue-500/50 transition-all duration-300 mt-8">
                  <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center mb-4">
                    <Lock className="text-blue-400" size={24} />
                  </div>
                  <h3 className="font-thunder text-white font-semibold mb-2">Blockchain Verified</h3>
                  <p className="font-gotham text-gray-400 text-sm">Every transaction recorded on blockchain</p>
                </div>

                {/* Card 3 */}
                <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-6 hover:border-blue-500/50 transition-all duration-300">
                  <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center mb-4">
                    <Zap className="text-blue-400" size={24} />
                  </div>
                  <h3 className="font-thunder text-white font-semibold mb-2">Instant Transfer</h3>
                  <p className="font-gotham text-gray-400 text-sm">Secure asset transfer in seconds</p>
                </div>

                {/* Card 4 */}
                <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-6 hover:border-blue-500/50 transition-all duration-300 mt-8">
                  <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center mb-4">
                    <CheckCircle className="text-blue-400" size={24} />
                  </div>
                  <h3 className="font-thunder text-white font-semibold mb-2">Verified Users</h3>
                  <p className="font-gotham text-gray-400 text-sm">Multi-level KYC verification</p>
                </div>
              </div>
            </div>

            <div className="relative mt-16 flex justify-center lg:hidden">
              <BounceCards
                className="revault-bounceCards"
                images={showcaseImages}
                containerWidth={500}
                containerHeight={240}
                animationDelay={0.35}
                animationStagger={0.08}
                easeType="elastic.out(1, 0.55)"
                transformStyles={showcaseTransforms}
                enableHover={false}
              />
            </div>

          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="relative py-16 px-8 z-10 bg-gray-900/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index}>
                <div className="text-3xl md:text-4xl font-black text-blue-500 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-400 text-sm uppercase tracking-wider font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Platform Showcase Section */}
      <div className="relative py-20 px-4 z-10 overflow-hidden">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[0.9fr_1.1fr] gap-12 items-center">
          <div>
            <p className="font-gotham text-sm uppercase tracking-[0.18em] text-cyan-400 mb-4">
              Product previews
            </p>
            <h3 className="font-thunder text-4xl md:text-5xl font-black mb-6">
              SHOW THE <span className="text-cyan-400">REAL SCREENS</span>
            </h3>
            <p className="font-gotham text-gray-400 text-lg leading-relaxed max-w-xl">
              Replace the files in <span className="text-gray-200">public/showcase</span> with your own website photos or screenshots to update this animated card stack.
            </p>
          </div>

          <div className="flex justify-center min-h-[300px]">
            <BounceCards
              className="revault-bounceCards"
              images={showcaseImages}
              containerWidth={560}
              containerHeight={300}
              animationDelay={0.25}
              animationStagger={0.08}
              easeType="elastic.out(1, 0.55)"
              transformStyles={showcaseTransforms}
              enableHover={true}
            />
          </div>
        </div>
      </div>

      {/* How It Works Section */}
      <div className="relative py-20 px-4 z-10">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-5xl font-black text-center mb-16">
            HOW IT <span className="text-cyan-400">WORKS</span>
          </h3>
          
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Register', desc: 'Create account with multi-level verification' },
              { step: '02', title: 'Browse', desc: 'Explore encrypted digital assets' },
              { step: '03', title: 'Purchase', desc: 'Secure payment with blockchain verification' },
              { step: '04', title: 'Transfer', desc: 'Instant encrypted asset delivery' },
            ].map((item, index) => (
              <div key={index} className="relative">
                <div className="text-7xl font-black text-cyan-500/20 mb-4">{item.step}</div>
                <h4 className="text-2xl font-bold mb-2">{item.title}</h4>
                <p className="text-gray-400">{item.desc}</p>
                {index < 3 && (
                  <div className="hidden md:block absolute top-12 -right-4 text-cyan-500">
                    <ArrowRight size={24} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Trust Section */}
      <div className="relative py-20 px-4 z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-5xl font-black mb-12">
            TRUSTED BY <span className="text-cyan-400">THOUSANDS</span>
          </h3>
          
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              'End-to-End Encryption',
              'Blockchain Verified',
              'Multi-Level KYC',
              'Escrow Protection',
              '24/7 Support',
              'Instant Transfers',
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-center space-x-3 bg-gray-900 border border-gray-800 rounded-xl p-4"
              >
                <CheckCircle className="text-cyan-400 flex-shrink-0" size={24} />
                <span className="font-semibold">{item}</span>
              </div>
            ))}
          </div>

          <button
            onClick={() => navigate('/auth')}
            className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-12 py-5 rounded-full font-bold text-xl hover:shadow-2xl hover:shadow-cyan-500/50 transition-all duration-300 transform hover:scale-105"
          >
            START TRADING NOW
          </button>
        </div>
      </div>

      {/* Footer CTA */}
      <div className="relative py-16 px-4 border-t border-gray-800 z-10">
        <div className="max-w-4xl mx-auto text-center">
          <Shield className="text-cyan-400 mx-auto mb-6" size={64} />
          <h3 className="text-4xl font-black mb-4">
            YOUR ASSETS. YOUR SECURITY.
          </h3>
          <p className="text-xl text-gray-400 mb-8">
            Join the most secure digital asset marketplace today
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-500">
            <span>🔒 Bank-Level Security</span>
            <span>•</span>
            <span>⛓️ Blockchain Verified</span>
            <span>•</span>
            <span>✓ Trusted by 5,000+ Users</span>
          </div>
        </div>
      </div>
      
      </div>
    </div>
  );
};

export default HomePage;
