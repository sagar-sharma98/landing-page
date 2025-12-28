import NFTCard from './NFTCard';
import { images } from '../assets/images';

const TrendingNFTs = () => {
  const nfts = [
    { artist: 'Sebastian', category: 'Golden Flower', price: '2.3 ETH', image: images.trending1 },
    { artist: 'Ferhat Deniz', category: 'Perfect Darkz', price: '2.3 ETH', image: images.trending2 },
    { artist: 'Javier Miranda', category: 'Javier Minerals', price: '2.3 ETH', image: images.trending3 },
    { artist: 'Polina Kondrashova', category: 'Rodina Kondratenko', price: '2.3 ETH', image: images.trending4 },
    { artist: 'Milad Fakurian', category: 'MilesP Houston', price: '2.3 ETH', image: images.trending5 },
    { artist: 'Erick Butler', category: 'Erick Butler', price: '2.3 ETH', image: images.trending6 },
  ];

  return (
    <section className="relative pt-0 pb-0 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-black via-purple-900/20 to-black overflow-hidden">
      {/* Background gradient effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(147,51,234,0.3),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(59,130,246,0.3),transparent_50%)]"></div>
      
      <div className="container mx-auto relative z-10 py-16">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-12 gap-4">
          <div className="max-w-2xl">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
              Trending This Week
            </h2>
            <p className="text-gray-400 text-base sm:text-lg">
              Lorem ipsum dolor sit amet, consectetur dolore adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>
          <button className="bg-white text-black font-semibold px-6 py-3 rounded-lg hover:bg-gray-200 transition-colors flex items-center gap-2">
            View All
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {nfts.map((nft, index) => (
            <NFTCard
              key={index}
              artist={nft.artist}
              category={nft.category}
              price={nft.price}
              image={nft.image}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrendingNFTs;

