const NFTCard = ({ artist, category, price, image }) => {
  return (
    <div className="bg-gray-900/50 backdrop-blur-sm p-4 transition-all hover:transform hover:scale-105 cursor-pointer w-full">
      <div className="flex items-center justify-between mb-3">
        <div>
          <div className="text-white font-semibold text-lg">{artist}</div>
          <div className="text-gray-400 text-sm">{category}</div>
        </div>
        <div className="text-white font-semibold">{price}</div>
      </div>
      <div className="aspect-square relative overflow-hidden">
        <img 
          src={image} 
          alt={`${artist} - ${category}`} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent"></div>
      </div>
    </div>
  );
};

export default NFTCard;

