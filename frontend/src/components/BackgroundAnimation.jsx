import { motion } from 'framer-motion';

const BackgroundAnimation = () => {
  return (
    <div className="fixed inset-0 overflow-hidden -z-10 pointer-events-none bg-[#02010A]">
      
      {/* Layer 1: Vivid Mountain/Lake Landscape (Fully visible, not darkened heavily) */}
      <div 
        className="absolute inset-0 bg-cover bg-bottom opacity-90"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=2560&q=80')" }}
      ></div>

      {/* Layer 2: Color tint to match the blue/purple vividness of Cube Studio */}
      <div className="absolute inset-0 bg-[#1A1A40] mix-blend-overlay opacity-60"></div>
      
      {/* Layer 3: Purple fog/vegetation illusion at the bottom edges */}
      <div className="absolute inset-x-0 bottom-0 h-[60%] bg-gradient-to-r from-[#6e219e]/40 via-transparent to-[#6e219e]/40"></div>

      {/* Layer 4: Depth Fades (Only at the very bottom for water, keeping sky bright) */}
      <div className="absolute bottom-0 inset-x-0 h-[35vh] bg-gradient-to-t from-[#02010A] to-transparent"></div>

      {/* Layer 5: Radial highlight in the center for the Cube Studio look */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,#000000_150%)] opacity-80"></div>

      {/* Layer 6: Heavy Cinematic Grain (Noise) */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDUiLz4KPC9zdmc+')] mix-blend-overlay"></div>
    </div>
  );
};

export default BackgroundAnimation;
