import { useState } from 'react';

const ImageGallery = ({ images = [], title = 'Product' }) => {
  const safeImages = images.length > 0 ? images : ['/assets/images/women.jpg'];
  const [activeIndex, setActiveIndex] = useState(0);

  const sideImages = safeImages.slice(0, 3);

  return (
    <div className="intro-images">
      <div className="intro-big-image">
        <img src={safeImages[activeIndex] || safeImages[0]} alt={title} />
      </div>
      <div className="intro-small-images">
        {sideImages.map((img, idx) => (
          <div
            key={`${img}-${idx}`}
            className={`small-img-box ${activeIndex === idx ? 'active' : ''}`}
            onClick={() => setActiveIndex(idx)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && setActiveIndex(idx)}
          >
            <img src={img} alt={`${title} view ${idx + 1}`} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ImageGallery;
