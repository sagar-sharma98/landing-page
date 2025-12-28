import { images } from '../assets/images';

const PopularArtists = () => {
  const artists = [
    { name: 'Ferhat Doniz', image: images.artist1 },
    { name: 'Gobastian', image: images.artist2 },
    { name: 'Javier Miranda', image: images.artist3 },
    { name: 'Erick Butler', image: images.artist4 },
  ];

  return (
    <section className="relative pt-0 pb-0 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-black via-purple-900/20 to-black overflow-hidden">
      {/* Background gradient effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(147,51,234,0.3),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(59,130,246,0.3),transparent_50%)]"></div>
      
      <div className="container mx-auto relative z-10 py-16">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-12 gap-4">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white">
            Popular Artists
          </h2>
          <button className="bg-white text-black font-semibold px-6 py-3 rounded-lg hover:bg-gray-200 transition-colors flex items-center gap-2">
            View All Artists
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8">
          {artists.map((artist, index) => (
            <div key={index} className="text-center">
              <div className="w-24 h-24 sm:w-32 sm:h-32 mx-auto mb-4 rounded-full overflow-hidden border-4 border-purple-500/30 shadow-lg">
                <img 
                  src={artist.image} 
                  alt={artist.name} 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-white font-semibold text-sm sm:text-base">{artist.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularArtists;

