import React from 'react';
import { Search, Filter, SlidersHorizontal, Shield, CheckCircle } from 'lucide-react';

const SearchFiltersBar = ({
  searchTerm,
  setSearchTerm,
  selectedCategory,
  setSelectedCategory,
  sortBy,
  setSortBy,
  verifiedOnly,
  setVerifiedOnly,
  showAdvancedFilters,
  setShowAdvancedFilters,
  resultsCount
}) => {
  return (
    <div className="sticky top-16 z-40 bg-black border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 py-4">
        
        {/* Main Filter Bar */}
        <div className="flex flex-col lg:flex-row gap-4 items-center">
          
          {/* Global Search */}
          <div className="flex-1 relative min-w-0">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search all encrypted assets..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-gray-900/50 border border-gray-700 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all font-gotham"
            />
          </div>

          {/* Category Dropdown */}
          <div className="relative">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-xl text-white focus:outline-none focus:border-blue-500 appearance-none cursor-pointer min-w-[160px] font-gotham"
            >
              <option value="all">All Categories</option>
              <option value="tickets">Event Tickets</option>
              <option value="gaming">Gaming Accounts</option>
              <option value="digital">Digital Content</option>
            </select>
          </div>

          {/* Verified Sellers Toggle */}
          <button
            onClick={() => setVerifiedOnly(!verifiedOnly)}
            className={`flex items-center gap-2 px-4 py-3 rounded-xl border transition-all font-gotham font-medium ${
              verifiedOnly
                ? 'bg-green-600/20 border-green-500/50 text-green-400'
                : 'bg-gray-900/50 border-gray-700 text-gray-300 hover:border-green-500/50'
            }`}
          >
            <Shield size={18} />
            <span className="hidden sm:inline">Verified Only</span>
            {verifiedOnly && <CheckCircle size={16} />}
          </button>

          {/* Sort Dropdown */}
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-xl text-white focus:outline-none focus:border-blue-500 appearance-none cursor-pointer min-w-[140px] font-gotham"
            >
              <option value="newest">Newest</option>
              <option value="price-low">Price ↑</option>
              <option value="price-high">Price ↓</option>
              <option value="rating">Top Rated</option>
              <option value="popular">Popular</option>
            </select>
          </div>

          {/* Advanced Filters Toggle */}
          <button
            onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
            className={`flex items-center gap-2 px-4 py-3 rounded-xl border transition-all font-gotham font-medium ${
              showAdvancedFilters
                ? 'bg-blue-600 border-blue-500 text-white'
                : 'bg-gray-900/50 border-gray-700 text-gray-300 hover:border-blue-500'
            }`}
          >
            <SlidersHorizontal size={18} />
            <span className="hidden sm:inline">Filters</span>
          </button>
        </div>

        {/* Results Summary */}
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-800">
          <div className="text-gray-400 font-gotham">
            <span className="text-white font-semibold">{resultsCount}</span> encrypted assets found
            {selectedCategory !== 'all' && (
              <span className="ml-2 px-2 py-1 bg-blue-600/20 text-blue-400 rounded-md text-xs">
                {selectedCategory}
              </span>
            )}
            {verifiedOnly && (
              <span className="ml-2 px-2 py-1 bg-green-600/20 text-green-400 rounded-md text-xs flex items-center gap-1">
                <Shield size={12} />
                Verified
              </span>
            )}
          </div>
          
          <div className="flex items-center gap-2 text-sm text-gray-400 font-gotham">
            <Shield size={16} className="text-green-500" />
            All transactions blockchain secured
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchFiltersBar;
