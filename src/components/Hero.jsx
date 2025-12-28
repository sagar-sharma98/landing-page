import { images } from '../assets/images';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 pb-0 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-black via-purple-900/20 to-black overflow-hidden">
      {/* Background gradient effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(147,51,234,0.3),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(59,130,246,0.3),transparent_50%)]"></div>
      
      <div className="container mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="space-y-8">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight">
              Discover Rare Collections Of Art & NFT's
            </h1>
            
            <p className="text-gray-400 text-lg sm:text-xl max-w-xl">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
            </p>

            <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold px-8 py-4 rounded-lg text-lg hover:from-purple-700 hover:to-pink-700 transition-all transform hover:scale-105 shadow-lg shadow-purple-500/50">
              EXPLORE
            </button>

            {/* Statistics */}
            <div className="flex flex-wrap gap-8 sm:gap-12 pt-4">
              <div>
                <div className="text-3xl sm:text-4xl font-bold text-white">32k+</div>
                <div className="text-gray-400 text-sm sm:text-base mt-1">Artists</div>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-bold text-white">20k+</div>
                <div className="text-gray-400 text-sm sm:text-base mt-1">Auctions</div>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-bold text-white">10k+</div>
                <div className="text-gray-400 text-sm sm:text-base mt-1">NFT's</div>
              </div>
            </div>
          </div>

          {/* Right Column - NFT Cards */}
          <div className="relative mt-8 lg:mt-0">
            <div className="relative">
              {/* Back Card */}
              <div className="absolute -bottom-4 -right-4 w-full max-w-sm bg-purple-900/30 backdrop-blur-sm rounded-2xl p-4 transform rotate-3 border border-purple-500/30 opacity-80">
                <div className="aspect-square rounded-xl mb-3 overflow-hidden">
                  <img src={images.heroCard2} alt="NFT Artwork" className="w-full h-full object-cover" />
                </div>
                <div className="bg-black/40 backdrop-blur-sm rounded-lg p-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">Current Bid</span>
                    <span className="text-white font-semibold">+ 2.8 ETH</span>
                  </div>
                </div>
              </div>

              {/* Front Card */}
              <div className="relative w-full max-w-sm bg-purple-900/30 backdrop-blur-sm rounded-2xl p-4 transform -rotate-2 border border-purple-500/30 shadow-2xl">
                <div className="aspect-square rounded-xl mb-3 relative overflow-hidden">
                  <img src={images.heroCard1} alt="NFT Artwork" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/10 to-transparent"></div>
                </div>
                
                {/* Bidding Overlay */}
                <div className="bg-black/60 backdrop-blur-md rounded-lg p-4 border border-white/10">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-400 to-pink-400"></div>
                      <div>
                        <div className="text-xs text-gray-400">Laura</div>
                        <div className="text-xs text-white font-semibold">0.21 Weth</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-gray-400">Remaining Time</div>
                      <div className="text-xs text-white font-semibold">18h : 57m : 14s</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between pt-3 border-t border-white/10">
                    <div>
                      <div className="text-xs text-gray-400">Current Bid</div>
                      <div className="text-sm text-white font-semibold flex items-center">
                        <span className="mr-1">⧫</span> 2.8 ETH
                      </div>
                    </div>
                    <button className="bg-white text-black px-4 py-2 rounded-lg text-xs font-semibold hover:bg-gray-200 transition-colors">
                      PLACE A BID
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

