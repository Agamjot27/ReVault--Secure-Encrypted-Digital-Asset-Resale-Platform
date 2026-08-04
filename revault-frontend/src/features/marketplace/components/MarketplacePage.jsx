import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchListingsSuccess } from '../../../store/slices/listingsSlice';
import ListingCard from './ListingCard';
import ListingDetailModal from './ListingDetailModal';
import { ChevronDown, SlidersHorizontal, Search } from 'lucide-react';
import Shuffle from '../../../components/effects/Shuffle';

const MarketplacePage = () => {
  const dispatch = useDispatch();
  const { listings } = useSelector((state) => state.listings);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedListing, setSelectedListing] = useState(null);
  const [sortBy, setSortBy] = useState('featured');
  const [showFilters, setShowFilters] = useState(false);

  // Categories for navigation
  const categories = [
    { id: 'all', name: 'All Assets', count: 0 },
    { id: 'tickets', name: 'Event Tickets', count: 0 },
    { id: 'gaming', name: 'Gaming Accounts', count: 0 },
    { id: 'digital', name: 'Digital Content', count: 0 },
    { id: 'nft', name: 'NFTs', count: 0 },
    { id: 'software', name: 'Software Licenses', count: 0 }
  ];

  useEffect(() => {
    // Mock data - in production, fetch from API
    const mockListings = [
      // Event Tickets
      {
        id: '1',
        title: 'Concert Ticket: Neon Dreams',
        description: 'Premium VIP ticket for the Neon Dreams concert at Madison Square Garden with backstage access',
        price: 75.00,
        category: 'tickets',
        sellerName: 'EventMaster',
        sellerRating: 4.8,
        imageUrl: 'https://via.placeholder.com/400/22C55E/FFFFFF?text=Concert+Ticket',
        encrypted: true,
        verificationHash: '0xab1fade1c0d57a7af66ab4ead79fade1c0d57a7af66ab4ead7c2c2eb7b11a91385',
        blockchainRecord: '0x1234...5678',
      },
      {
        id: '2',
        title: 'Festival Pass: Electric Forest',
        description: '3-day all-access pass to Electric Forest Music Festival with camping privileges',
        price: 250.00,
        category: 'tickets',
        sellerName: 'FestivalPro',
        sellerRating: 4.9,
        imageUrl: 'https://via.placeholder.com/400/22C55E/FFFFFF?text=Festival+Pass',
        encrypted: true,
        verificationHash: '0xab2fade1c0d57a7af66ab4ead79fade1c0d57a7af66ab4ead7c2c2eb7b11a91386',
        blockchainRecord: '0x1235...5679',
      },
      {
        id: '3',
        title: 'Sports Ticket: NBA Finals',
        description: 'Courtside seats for NBA Finals Game 7 - Lakers vs Warriors premium experience',
        price: 1200.00,
        category: 'tickets',
        sellerName: 'SportsVIP',
        sellerRating: 5.0,
        imageUrl: 'https://via.placeholder.com/400/22C55E/FFFFFF?text=NBA+Finals',
        encrypted: true,
        verificationHash: '0xab3fade1c0d57a7af66ab4ead79fade1c0d57a7af66ab4ead7c2c2eb7b11a91387',
        blockchainRecord: '0x1236...5680',
      },
      
      // Gaming Accounts
      {
        id: '4',
        title: 'Gaming Account: Fortnite Pro',
        description: 'Level 100 Fortnite account with rare skins, 10,000 V-Bucks and exclusive emotes',
        price: 150.00,
        category: 'gaming',
        sellerName: 'GamerHub',
        sellerRating: 4.9,
        imageUrl: 'https://via.placeholder.com/400/F97316/FFFFFF?text=Fortnite+Pro',
        encrypted: true,
        verificationHash: '0xce4fade1c0d57a7af66ab4ead79fade1c0d57a7af66ab4ead7c2c2eb7b11a91390',
        blockchainRecord: '0x6789...0123',
      },
      {
        id: '5',
        title: 'Gaming Account: Valorant Elite',
        description: 'Radiant rank Valorant account with exclusive weapon skins and agent unlocks',
        price: 300.00,
        category: 'gaming',
        sellerName: 'EliteGaming',
        sellerRating: 4.7,
        imageUrl: 'https://via.placeholder.com/400/F97316/FFFFFF?text=Valorant+Elite',
        encrypted: true,
        verificationHash: '0xce5fade1c0d57a7af66ab4ead79fade1c0d57a7af66ab4ead7c2c2eb7b11a91391',
        blockchainRecord: '0x6790...0124',
      },
      {
        id: '6',
        title: 'Gaming Account: CS2 Supreme',
        description: 'Global Elite CS2 account with Dragon Lore AWP and rare knife collection',
        price: 450.00,
        category: 'gaming',
        sellerName: 'ProGamers',
        sellerRating: 4.8,
        imageUrl: 'https://via.placeholder.com/400/F97316/FFFFFF?text=CS2+Supreme',
        encrypted: true,
        verificationHash: '0xce6fade1c0d57a7af66ab4ead79fade1c0d57a7af66ab4ead7c2c2eb7b11a91392',
        blockchainRecord: '0x6791...0125',
      },
      
      // Digital Content
      {
        id: '7',
        title: 'Digital Art: Cyber Punk Collection',
        description: 'Exclusive digital art collection featuring 10 high-resolution cyberpunk artworks',
        price: 85.00,
        category: 'digital',
        sellerName: 'ArtistVault',
        sellerRating: 4.9,
        imageUrl: 'https://via.placeholder.com/400/3B82F6/FFFFFF?text=Cyber+Art',
        encrypted: true,
        verificationHash: '0xde1fade1c0d57a7af66ab4ead79fade1c0d57a7af66ab4ead7c2c2eb7b11a91394',
        blockchainRecord: '0x7890...1234',
      },
      {
        id: '8',
        title: 'Digital Course: Web3 Development',
        description: 'Complete Web3 development course with 50+ hours of premium content and certificates',
        price: 199.00,
        category: 'digital',
        sellerName: 'TechAcademy',
        sellerRating: 5.0,
        imageUrl: 'https://via.placeholder.com/400/3B82F6/FFFFFF?text=Web3+Course',
        encrypted: true,
        verificationHash: '0xde2fade1c0d57a7af66ab4ead79fade1c0d57a7af66ab4ead7c2c2eb7b11a91395',
        blockchainRecord: '0x7891...1235',
      },
      {
        id: '9',
        title: 'Digital Music: Producer Pack',
        description: 'Professional music production pack with 500+ samples, beats and exclusive loops',
        price: 120.00,
        category: 'digital',
        sellerName: 'BeatMakers',
        sellerRating: 4.7,
        imageUrl: 'https://via.placeholder.com/400/3B82F6/FFFFFF?text=Music+Pack',
        encrypted: true,
        verificationHash: '0xde3fade1c0d57a7af66ab4ead79fade1c0d57a7af66ab4ead7c2c2eb7b11a91396',
        blockchainRecord: '0x7892...1236',
      },
      {
        id: '10',
        title: 'Digital Software: Premium Tools',
        description: 'Lifetime license for premium design software suite with all plugins included',
        price: 350.00,
        category: 'digital',
        sellerName: 'SoftwarePro',
        sellerRating: 4.8,
        imageUrl: 'https://via.placeholder.com/400/3B82F6/FFFFFF?text=Software+Suite',
        encrypted: true,
        verificationHash: '0xde4fade1c0d57a7af66ab4ead79fade1c0d57a7af66ab4ead7c2c2eb7b11a91397',
        blockchainRecord: '0x7893...1237',
      },
      
      // More Event Tickets
      {
        id: '11',
        title: 'Concert Ticket: Taylor Swift Eras',
        description: 'VIP experience tickets for Taylor Swift Eras Tour with meet & greet access',
        price: 450.00,
        category: 'tickets',
        sellerName: 'ConcertKing',
        sellerRating: 4.9,
        imageUrl: 'https://via.placeholder.com/400/22C55E/FFFFFF?text=Taylor+Swift',
        encrypted: true,
        verificationHash: '0xab4fade1c0d57a7af66ab4ead79fade1c0d57a7af66ab4ead7c2c2eb7b11a91388',
        blockchainRecord: '0x1237...5681',
      },
      {
        id: '12',
        title: 'Theater Ticket: Broadway Hamilton',
        description: 'Premium orchestra seats for Hamilton on Broadway - Saturday evening show',
        price: 320.00,
        category: 'tickets',
        sellerName: 'BroadwayVIP',
        sellerRating: 4.8,
        imageUrl: 'https://via.placeholder.com/400/22C55E/FFFFFF?text=Hamilton',
        encrypted: true,
        verificationHash: '0xab5fade1c0d57a7af66ab4ead79fade1c0d57a7af66ab4ead7c2c2eb7b11a91389',
        blockchainRecord: '0x1238...5682',
      },
      {
        id: '13',
        title: 'Festival Pass: Coachella VIP',
        description: 'Weekend 1 VIP pass for Coachella with artist area access and premium amenities',
        price: 800.00,
        category: 'tickets',
        sellerName: 'FestivalElite',
        sellerRating: 5.0,
        imageUrl: 'https://via.placeholder.com/400/22C55E/FFFFFF?text=Coachella+VIP',
        encrypted: true,
        verificationHash: '0xab6fade1c0d57a7af66ab4ead79fade1c0d57a7af66ab4ead7c2c2eb7b11a91390',
        blockchainRecord: '0x1239...5683',
      },
      
      // More Gaming Accounts
      {
        id: '14',
        title: 'Gaming Account: Apex Legends Master',
        description: 'Master tier Apex Legends account with heirloom shards and legendary skins',
        price: 200.00,
        category: 'gaming',
        sellerName: 'ApexPro',
        sellerRating: 4.6,
        imageUrl: 'https://via.placeholder.com/400/F97316/FFFFFF?text=Apex+Master',
        encrypted: true,
        verificationHash: '0xce7fade1c0d57a7af66ab4ead79fade1c0d57a7af66ab4ead7c2c2eb7b11a91393',
        blockchainRecord: '0x6792...0126',
      },
      {
        id: '15',
        title: 'Gaming Account: League of Legends Diamond',
        description: 'Diamond rank LoL account with 150+ skins and all champions unlocked',
        price: 180.00,
        category: 'gaming',
        sellerName: 'LeagueElite',
        sellerRating: 4.7,
        imageUrl: 'https://via.placeholder.com/400/F97316/FFFFFF?text=LoL+Diamond',
        encrypted: true,
        verificationHash: '0xce8fade1c0d57a7af66ab4ead79fade1c0d57a7af66ab4ead7c2c2eb7b11a91394',
        blockchainRecord: '0x6793...0127',
      },
      {
        id: '16',
        title: 'Gaming Account: Rocket League Champion',
        description: 'Champion rank Rocket League account with rare goal explosions and car designs',
        price: 120.00,
        category: 'gaming',
        sellerName: 'RocketPro',
        sellerRating: 4.5,
        imageUrl: 'https://via.placeholder.com/400/F97316/FFFFFF?text=Rocket+League',
        encrypted: true,
        verificationHash: '0xce9fade1c0d57a7af66ab4ead79fade1c0d57a7af66ab4ead7c2c2eb7b11a91395',
        blockchainRecord: '0x6794...0128',
      },
      {
        id: '17',
        title: 'Gaming Account: World of Warcraft Mythic',
        description: 'Max level WoW character with mythic raid gear and rare mounts collection',
        price: 380.00,
        category: 'gaming',
        sellerName: 'WoWMaster',
        sellerRating: 4.9,
        imageUrl: 'https://via.placeholder.com/400/F97316/FFFFFF?text=WoW+Mythic',
        encrypted: true,
        verificationHash: '0xce10fade1c0d57a7af66ab4ead79fade1c0d57a7af66ab4ead7c2c2eb7b11a91396',
        blockchainRecord: '0x6795...0129',
      },
      
      // More Digital Content
      {
        id: '18',
        title: 'Digital Template: UI/UX Design Kit',
        description: 'Complete UI/UX design system with 200+ components and Figma templates',
        price: 95.00,
        category: 'digital',
        sellerName: 'DesignStudio',
        sellerRating: 4.8,
        imageUrl: 'https://via.placeholder.com/400/3B82F6/FFFFFF?text=UI+Kit',
        encrypted: true,
        verificationHash: '0xde5fade1c0d57a7af66ab4ead79fade1c0d57a7af66ab4ead7c2c2eb7b11a91398',
        blockchainRecord: '0x7894...1238',
      },
      {
        id: '19',
        title: 'Digital Video: Masterclass Bundle',
        description: 'Exclusive masterclass video series on digital marketing and entrepreneurship',
        price: 250.00,
        category: 'digital',
        sellerName: 'EduMasters',
        sellerRating: 5.0,
        imageUrl: 'https://via.placeholder.com/400/3B82F6/FFFFFF?text=Masterclass',
        encrypted: true,
        verificationHash: '0xde6fade1c0d57a7af66ab4ead79fade1c0d57a7af66ab4ead7c2c2eb7b11a91399',
        blockchainRecord: '0x7895...1239',
      },
      {
        id: '20',
        title: 'Digital Photography: Stock Collection',
        description: 'Premium stock photography collection with 1000+ high-resolution images',
        price: 75.00,
        category: 'digital',
        sellerName: 'PhotoVault',
        sellerRating: 4.6,
        imageUrl: 'https://via.placeholder.com/400/3B82F6/FFFFFF?text=Stock+Photos',
        encrypted: true,
        verificationHash: '0xde7fade1c0d57a7af66ab4ead79fade1c0d57a7af66ab4ead7c2c2eb7b11a91400',
        blockchainRecord: '0x7896...1240',
      },
    ];
    dispatch(fetchListingsSuccess(mockListings));
  }, [dispatch]);

  const filteredListings = listings.filter((listing) => {
    const matchesCategory = selectedCategory === 'all' || listing.category === selectedCategory;
    return matchesCategory;
  });

  // Update category counts
  categories.forEach(category => {
    if (category.id === 'all') {
      category.count = listings.length;
    } else {
      category.count = listings.filter(listing => listing.category === category.id).length;
    }
  });

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section with Category Navigation */}
      <div className="bg-black">
        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Breadcrumb */}
          <div className="flex items-center space-x-2 text-sm mb-8 font-gotham">
            <span className="text-gray-400">Collections</span>
            <span className="text-gray-600">/</span>
            <span className="text-blue-400">Encrypted Assets</span>
          </div>

          {/* Main Title */}
          <div className="mb-8">
            <Shuffle
              text="BUY Assets"
              className="font-thunder text-4xl md:text-5xl lg:text-6xl font-black text-white"
              shuffleDirection="right"
              duration={0.6}
              animationMode="evenodd"
              shuffleTimes={2}
              ease="power3.out"
              stagger={0.05}
              threshold={0.1}
              triggerOnce={true}
              triggerOnHover={true}
              tag="h1"
              style={{
                fontFamily: '"Thunder", "Inter", sans-serif',
                fontWeight: '900'
              }}
            />
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-black border-b border-gray-800 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4">
          
          {/* Main Filter Row */}
          <div className="flex items-center justify-between gap-6 mb-6">
            
            {/* Show Filters Button */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-4 py-2 border border-gray-700 rounded-full text-white hover:border-blue-500 transition-all font-gotham whitespace-nowrap"
            >
              <SlidersHorizontal size={18} />
              Show filters
            </button>

            {/* Search Bar - Center */}
            <div className="flex-1 max-w-md relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Search encrypted assets..."
                className="w-full pl-12 pr-4 py-2 bg-gray-900/50 border border-gray-700 rounded-full text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all font-gotham"
              />
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-3">
              <span className="text-gray-400 font-gotham whitespace-nowrap">Sort by:</span>
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none bg-black border border-gray-700 rounded-full px-4 py-2 pr-8 text-white focus:outline-none focus:border-blue-500 font-gotham cursor-pointer whitespace-nowrap"
                >
                  <option value="featured">Featured</option>
                  <option value="newest">Newest</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
              </div>
            </div>
          </div>

          {/* Category Navigation Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-full font-gotham font-medium transition-all ${
                  selectedCategory === category.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white'
                }`}
              >
                {category.name}
                {category.count > 0 && (
                  <span className="ml-2 text-xs opacity-75">({category.count})</span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <div className="bg-black border-b border-gray-800">
          <div className="max-w-7xl mx-auto px-4 py-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2 font-gotham">Price Range</label>
                <div className="space-y-2">
                  <input
                    type="range"
                    min="0"
                    max="1000"
                    className="w-full accent-blue-600"
                  />
                  <div className="flex justify-between text-xs text-gray-400 font-gotham">
                    <span>$0</span>
                    <span>$1000+</span>
                  </div>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2 font-gotham">Verification</label>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2 accent-blue-600" />
                    <span className="text-sm text-gray-300 font-gotham">Blockchain Verified</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2 accent-blue-600" />
                    <span className="text-sm text-gray-300 font-gotham">Seller Verified</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2 font-gotham">Rating</label>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2 accent-blue-600" />
                    <span className="text-sm text-gray-300 font-gotham">4+ Stars</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2 accent-blue-600" />
                    <span className="text-sm text-gray-300 font-gotham">5 Stars</span>
                  </label>
                </div>
              </div>

              <div className="flex items-end">
                <button
                  onClick={() => setShowFilters(false)}
                  className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-all font-gotham font-medium"
                >
                  Apply Filters
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredListings.map((listing) => (
            <ListingCard
              key={listing.id}
              listing={listing}
              onViewDetails={() => setSelectedListing(listing)}
            />
          ))}
        </div>

        {/* Empty State */}
        {filteredListings.length === 0 && (
          <div className="text-center py-16">
            <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="text-gray-400" size={32} />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2 font-thunder">No assets found</h3>
            <p className="text-gray-400 mb-6 font-gotham">Try selecting a different category or adjusting your filters</p>
            <button
              onClick={() => setSelectedCategory('all')}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-all font-gotham font-semibold"
            >
              View All Assets
            </button>
          </div>
        )}
      </div>

      {/* Modal */}
      {selectedListing && (
        <ListingDetailModal
          listing={selectedListing}
          onClose={() => setSelectedListing(null)}
        />
      )}
    </div>
  );
};

export default MarketplacePage;
