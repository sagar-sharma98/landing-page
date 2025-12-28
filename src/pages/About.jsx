const About = () => {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-black via-purple-900/20 to-black overflow-hidden pt-32 pb-16 px-4 sm:px-6 lg:px-8">
      {/* Background gradient effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(147,51,234,0.3),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(59,130,246,0.3),transparent_50%)]"></div>
      
      <div className="container mx-auto max-w-4xl relative z-10">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6">
            About NFTino
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            We're revolutionizing the NFT marketplace with cutting-edge technology and a passion for digital art.
          </p>
        </div>

        {/* Story Section */}
        <div className="mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">Our Story</h2>
          <div className="space-y-4 text-gray-400 text-lg leading-relaxed">
            <p>
              NFTino was born from a vision to democratize digital art and create a platform where artists and collectors can connect seamlessly. Founded in 2023, we've built a community-driven marketplace that values creativity, innovation, and authenticity.
            </p>
            <p>
              Our platform combines cutting-edge blockchain technology with an intuitive user experience, making it easier than ever for artists to showcase their work and for collectors to discover rare and unique NFT collections.
            </p>
          </div>
        </div>

        {/* Mission Section */}
        <div className="mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">Our Mission</h2>
          <div className="space-y-4 text-gray-400 text-lg leading-relaxed">
            <p>
              To empower artists and creators worldwide by providing them with the tools and platform they need to monetize their digital art. We believe in the power of blockchain technology to transform how art is created, shared, and valued.
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-16">
          <div className="text-center p-6 bg-purple-900/20 rounded-2xl border border-purple-500/20">
            <div className="text-4xl font-bold text-white mb-2">32k+</div>
            <div className="text-gray-400">Active Artists</div>
          </div>
          <div className="text-center p-6 bg-purple-900/20 rounded-2xl border border-purple-500/20">
            <div className="text-4xl font-bold text-white mb-2">20k+</div>
            <div className="text-gray-400">NFT Collections</div>
          </div>
          <div className="text-center p-6 bg-purple-900/20 rounded-2xl border border-purple-500/20">
            <div className="text-4xl font-bold text-white mb-2">10k+</div>
            <div className="text-gray-400">Happy Collectors</div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold px-8 py-4 rounded-lg text-lg hover:from-purple-700 hover:to-pink-700 transition-all transform hover:scale-105 shadow-lg shadow-purple-500/50">
            Explore Marketplace
          </button>
        </div>
      </div>
    </div>
  );
};

export default About;

