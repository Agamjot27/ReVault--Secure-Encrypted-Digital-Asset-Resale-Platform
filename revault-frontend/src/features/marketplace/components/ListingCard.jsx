import React from 'react';
import { Lock, Star, Shield, DollarSign } from 'lucide-react';

const ListingCard = ({ listing, onViewDetails, viewMode = 'grid' }) => {
  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    const stars = [];
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Star key={i} className="h-4 w-4 fill-white" />
      );
    }
    
    if (hasHalfStar) {
      stars.push(
        <div key="half" className="relative">
          <Star className="h-4 w-4 fill-gray-600" />
          <div className="absolute top-0 left-0 w-1/2 overflow-hidden">
            <Star className="h-4 w-4 fill-white" />
          </div>
        </div>
      );
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <Star key={`empty-${i}`} className="h-4 w-4 fill-gray-600" />
      );
    }
    
    return stars;
  };

  const getCategoryTags = (category) => {
    const categoryMap = {
      'tickets': ['Events', 'Live', 'Premium'],
      'gaming': ['Gaming', 'Digital', 'Rare'],
      'digital': ['Digital', 'Content', 'Media']
    };
    return categoryMap[category] || ['Digital', 'Asset', 'Secure'];
  };

  const getCategoryName = (category) => {
    const categoryNames = {
      'tickets': 'EVENT TICKET',
      'gaming': 'GAMING ACCOUNT',
      'digital': 'DIGITAL CONTENT'
    };
    return categoryNames[category] || 'DIGITAL ASSET';
  };

  const formatProductName = (title) => {
    // Extract the product name after the colon
    const parts = title.split(': ');
    return parts.length > 1 ? parts[1].toUpperCase() : title.toUpperCase();
  };

  const getCategoryGlow = (category) => {
    const glowMap = {
      'tickets': {
        shadow: 'shadow-[0px_4px_16px_rgba(34,197,94,0.4)]',
        hoverShadow: 'hover:shadow-[0px_8px_32px_rgba(34,197,94,0.6)]',
        color: '#22c55e',
        priceColor: '#22c55e'
      },
      'gaming': {
        shadow: 'shadow-[0px_4px_16px_rgba(249,115,22,0.4)]',
        hoverShadow: 'hover:shadow-[0px_8px_32px_rgba(249,115,22,0.6)]',
        color: '#f97316',
        priceColor: '#f97316'
      },
      'digital': {
        shadow: 'shadow-[0px_4px_16px_rgba(59,130,246,0.4)]',
        hoverShadow: 'hover:shadow-[0px_8px_32px_rgba(59,130,246,0.6)]',
        color: '#3b82f6',
        priceColor: '#3b82f6'
      }
    };
    return glowMap[category] || glowMap['digital'];
  };

  const categoryGlow = getCategoryGlow(listing.category);

  return (
    <div className="group relative">
      <div className={`card ${categoryGlow.shadow} ${categoryGlow.hoverShadow} h-[400px] w-full max-w-[280px] mx-auto gap-2 rounded-3xl relative flex justify-end flex-col p-6 z-[1] overflow-hidden cursor-pointer transition-all duration-500 hover:scale-105`}>
        
        {/* Background */}
        <div className="absolute top-0 left-0 h-full w-full bg-[#111111] rounded-3xl"></div>

        {/* Encrypted Badge */}
        {listing.encrypted && (
          <div className="absolute top-4 right-4 z-10 bg-blue-600/20 backdrop-blur-sm border border-blue-500/50 text-blue-400 px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
            <Lock size={12} />
            <span>Encrypted</span>
          </div>
        )}

        {/* Content Container */}
        <div className="container text-white z-[2] relative font-gotham flex flex-col gap-2">
          
          {/* Category and Product Name */}
          <div className="h-fit w-full">
            {/* Category Name */}
            <div className="mb-1">
              <span 
                className="text-xs font-gotham font-bold tracking-widest opacity-80"
                style={{
                  color: categoryGlow.color,
                  textShadow: `0 0 4px ${categoryGlow.color}`,
                  letterSpacing: '0.15em'
                }}
              >
                {getCategoryName(listing.category)}:
              </span>
            </div>
            
            {/* Product Name */}
            <h1 
              className="card_heading text-xl tracking-wider mb-3 font-thunder"
              style={{
                fontWeight: '900',
                WebkitTextFillColor: 'transparent',
                WebkitTextStrokeWidth: '1px',
                WebkitTextStrokeColor: 'white',
                textShadow: '0 0 8px #fff',
                lineHeight: '1.1',
                fontSize: '1.4rem'
              }}
            >
              {formatProductName(listing.title)}
            </h1>
            
            {/* Price */}
            <p 
              className="text-lg font-gotham"
              style={{
                fontWeight: '700',
                WebkitTextFillColor: 'transparent',
                WebkitTextStrokeWidth: '1px',
                WebkitTextStrokeColor: categoryGlow.priceColor,
                textShadow: `0 0 8px ${categoryGlow.priceColor}`,
                fontSize: '1.3rem'
              }}
            >
              ${listing.price.toFixed(2)}
            </p>
          </div>

          {/* Rating */}
          <div className="flex justify-start items-center h-fit w-full gap-6">
            <div className="w-fit h-fit flex justify-start gap-1">
              {renderStars(listing.sellerRating)}
            </div>
            <div className="w-fit h-fit text-white font-gotham text-sm font-light">
              <p>{listing.sellerRating}/5 stars</p>
            </div>
          </div>

          {/* Category Tags */}
          <div className="flex justify-start items-center h-fit w-fit gap-2 flex-wrap">
            {getCategoryTags(listing.category).map((tag, index) => (
              <div
                key={index}
                className="border-2 border-white rounded-lg text-white font-gotham text-xs font-normal px-2 py-1 hover:bg-white hover:text-[#222222] duration-300 cursor-pointer"
              >
                <p>{tag}</p>
              </div>
            ))}
          </div>

          {/* Verification Badge */}
          {listing.verificationHash && (
            <div className="flex items-center gap-2 text-green-400 text-sm">
              <Shield size={16} />
              <span className="font-gotham">Blockchain Verified</span>
            </div>
          )}
        </div>

        {/* Expandable Description */}
        <p className="font-gotham block text-white font-light relative h-0 group-hover:h-28 leading-5 duration-500 overflow-hidden z-[2] text-sm">
          {listing.description}
        </p>

        {/* View Details Button - appears on hover */}
        <div className="absolute bottom-4 left-6 right-6 z-[3] opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
          <button
            onClick={onViewDetails}
            className="w-full text-white px-4 py-3 rounded-xl font-gotham font-semibold transition-all duration-300 shadow-lg"
            style={{
              backgroundColor: categoryGlow.color,
              boxShadow: `0 4px 14px 0 ${categoryGlow.color}25`
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = categoryGlow.color + 'dd';
              e.target.style.boxShadow = `0 6px 20px 0 ${categoryGlow.color}40`;
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = categoryGlow.color;
              e.target.style.boxShadow = `0 4px 14px 0 ${categoryGlow.color}25`;
            }}
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default ListingCard;
