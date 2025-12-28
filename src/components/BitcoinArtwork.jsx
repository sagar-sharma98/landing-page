import { images } from '../assets/images';

const BitcoinArtwork = () => {
  return (
    <section className="relative pt-0 pb-0 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-black via-purple-900/20 to-black overflow-hidden">
      {/* Background gradient effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(147,51,234,0.3),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(59,130,246,0.3),transparent_50%)]"></div>
      
      <div className="container mx-auto relative z-10 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left - Image */}
          <div className="order-2 lg:order-1">
            <div className="relative rounded-2xl overflow-hidden">
              <div className="aspect-square relative">
                <img 
                  src={images.bitcoinArtwork} 
                  alt="Bitcoin Art Work" 
                  className="w-full h-full object-cover"
                />
                {/* Decorative overlay */}
                <div className="absolute top-4 right-4 w-20 h-20 bg-purple-500/20 rounded-full blur-xl"></div>
                <div className="absolute bottom-4 left-4 w-32 h-32 bg-blue-500/20 rounded-full blur-2xl"></div>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div className="order-1 lg:order-2 space-y-6">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Bitcoin<br />Art Work
            </h2>
            
            <p className="text-gray-400 text-base sm:text-lg max-w-xl">
              Created by <span className="text-purple-400 hover:text-purple-300 cursor-pointer">Jonathan Borba</span>
            </p>
            
            <p className="text-gray-400 text-base sm:text-lg leading-relaxed max-w-xl">
              In publishing and graphic design, Lorem ipsum is a placeholder text commonly used to demonstrate the visual form of a document or a typeface without relying on meaningful content.
            </p>

            {/* Bid and Timer Section */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-8 pt-4">
              {/* Current Bid */}
              <div>
                <div className="text-sm text-gray-400 mb-2">Current Bid</div>
                <div className="text-3xl sm:text-4xl font-bold text-white">1.09 ETH</div>
                <div className="text-sm text-gray-400 mt-1">$1,835</div>
              </div>

              {/* Separator */}
              <div className="hidden sm:block w-px h-16 bg-gray-700"></div>

              {/* Auction Timer */}
              <div>
                <div className="text-sm text-gray-400 mb-3">Auction Ends In</div>
                <div className="flex gap-4 sm:gap-6">
                  <div className="text-center">
                    <div className="text-2xl sm:text-3xl font-bold text-white">18</div>
                    <div className="text-xs text-gray-400 mt-1">Hours</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl sm:text-3xl font-bold text-white">57</div>
                    <div className="text-xs text-gray-400 mt-1">Minutes</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl sm:text-3xl font-bold text-white">14</div>
                    <div className="text-xs text-gray-400 mt-1">Seconds</div>
                  </div>
                </div>
              </div>
            </div>

            <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold px-8 py-4 rounded-lg text-lg hover:from-purple-700 hover:to-pink-700 transition-all transform hover:scale-105 shadow-lg shadow-purple-500/50 mt-6">
              Bid Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BitcoinArtwork;

