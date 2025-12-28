import { images } from '../assets/images';

const JoinCommunity = () => {
  return (
    <section className="relative pt-0 pb-0 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-black via-purple-900/20 to-black overflow-hidden">
      {/* Background gradient effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(147,51,234,0.3),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(59,130,246,0.3),transparent_50%)]"></div>
      
      <div className="container mx-auto relative z-10 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left - Wave Graphic */}
          <div className="order-2 lg:order-1">
            <div className="relative rounded-2xl overflow-hidden">
              <div className="aspect-square relative">
                <img 
                  src={images.communityWave} 
                  alt="Community Wave" 
                  className="w-full h-full object-cover"
                />
                {/* Overlay for wave effect */}
                <div className="absolute inset-0 bg-blue-500/20"></div>
              </div>
            </div>
          </div>

          {/* Right - Text and Button */}
          <div className="order-1 lg:order-2 space-y-6">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Join The Community And Get The Best NFT Collection
            </h2>

            <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold px-8 py-4 rounded-lg text-lg hover:from-purple-700 hover:to-pink-700 transition-all transform hover:scale-105 shadow-lg shadow-purple-500/50 mt-6">
              JOIN COMMUNITY
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default JoinCommunity;

