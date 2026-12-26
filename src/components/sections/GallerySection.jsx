import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { images } from '../../data/content';

const GallerySection = ({ heading, subheading, btn }) => {
  const [imageClasses, setImageClasses] = useState({});
  const [imgDisplay, setImgDisplay] = useState(8);

  const imageRefs = useRef([]);

  const showMore = () => {
    setImgDisplay((prev) => Math.min(prev + 8, images.length));
  };

  useEffect(() => {
    const updateImageClasses = () => {
      const updatedClasses = {};
      imageRefs.current.forEach((img, index) => {
        if (img) {
          const aspectRatio = img.naturalWidth / img.naturalHeight;
          if (aspectRatio > 1.5) {
            updatedClasses[images[index].id] = 'wide md:col-span-2 col-span-1';
          } else if (aspectRatio < 0.75) {
            updatedClasses[images[index].id] = 'tall md:row-span-2 row-span-1';
          } else {
            updatedClasses[images[index].id] = '';
          }
        }
      });
      setImageClasses(updatedClasses);
    };

    const loaded = imageRefs.current;
    const handleImageLoad = () => updateImageClasses();
    imageRefs.current.forEach((img) => {
      if (img) img.onload = handleImageLoad;
    });

    return () => {
      loaded.forEach((img) => {
        if (img) img.onload = null;
      });
    };
  }, [imgDisplay]);

  return (
    <section className="relative py-20 px-6 sm:px-8 lg:px-12 bg-gray-50 overflow-hidden">
      {/* Background gradients */}
      <div className='absolute top-20 left-1/4 w-72 h-72 bg-red-500/5 rounded-full blur-3xl'></div>
      <div className='absolute bottom-20 right-1/4 w-72 h-72 bg-red-500/5 rounded-full blur-3xl'></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-12">
          <div className='inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-50 border border-red-100 mb-4'>
            <div className='w-2 h-2 bg-red-500 rounded-full animate-pulse'></div>
            <span className='text-sm font-medium text-red-600'>Gallery</span>
          </div>
          <h3 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
            {heading}
          </h3>
          <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto">
            {subheading}
          </p>
        </div>

        {/* Gallery grid */}
        <div className="gallery grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 auto-rows-[200px]">
          {images.slice(0, imgDisplay).map((image, index) => (
            <div
              key={image.id}
              className={`group relative overflow-hidden rounded-2xl shadow-md hover:shadow-2xl transition-all duration-500 ${imageClasses[image.id] || ''}`}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-slate-900/0 to-slate-900/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"></div>
              <div className="absolute inset-0 border-2 border-red-500/0 group-hover:border-red-500/50 rounded-2xl transition-all duration-300 z-10"></div>
              <img
                ref={(el) => (imageRefs.current[index] = el)}
                src={image.src}
                alt="Gallery"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex justify-center gap-4 mt-12">
          {imgDisplay < images.length && btn === 'View More' && (
            <button
              onClick={showMore}
              className="group relative px-8 py-3 bg-gradient-to-r from-red-600 to-red-700 text-white font-semibold rounded-xl shadow-lg shadow-red-500/30 hover:shadow-xl hover:shadow-red-500/40 transition-all duration-300 hover:scale-105"
            >
              <span className="relative z-10">View More</span>
              <div className="absolute inset-0 bg-gradient-to-r from-red-700 to-red-800 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
          )}

          {btn === 'Visit Gallery' && (
            <Link to="/gallery">
              <button className="group relative px-8 py-3 bg-slate-800 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 overflow-hidden">
                <span className="relative z-10">Visit Gallery</span>
                <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-red-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
