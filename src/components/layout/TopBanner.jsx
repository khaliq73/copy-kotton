import { X } from 'lucide-react';
import { useState } from 'react';

const TopBanner = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="bg-black text-white text-center py-2 px-4 relative text-sm">
      <p>
        Free shipping for all orders over PKR 4000 🚚
      </p>
      <button
        onClick={() => setIsVisible(false)}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-white/10 rounded"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};

export default TopBanner;
