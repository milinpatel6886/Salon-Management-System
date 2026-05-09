import React, { use, useEffect, useState } from "react";
import { X } from "lucide-react";
import * as galleryService from "../../services/galleryservice";

function GalleryPage() {
  const [gallery, setGallery] = useState([]);
  const [selectedImage, setSelectedImage] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchGallery();
  }, []);

  const fetchGallery = async () => {
    try {
      const data = await galleryService.getGalleryList();
      setGallery(data);
    } catch (error) {
      console.error("Failed to fetch gallery:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark text-light py-20 px-4 md:px-0">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-serif font-bold mb-4">Our Gallery</h1>
          <p className="text-gray-400 text-lg">
            Explore our latest work and transformations
          </p>
        </div>

        {loading ? (
          <div className="text-center text-gray-400 py-12">
            Loading gallery...
          </div>
        ) : gallery.length === 0 ? (
          <div className="text-center text-gray-400 py-12">
            No images in gallery
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {gallery.map((image) => (
                <div
                  key={image._id}
                  onClick={() => setSelectedImage(image)}
                  className="cursor-pointer group overflow-hidden rounded-lg"
                >
                  <img
                    src={image.image}
                    alt={image.title || "Gallery"}
                    className="w-full h-64 object-cover group-hover:scale-110 transition duration-300"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-end p-4">
                    <div>
                      <h3 className="text-light font-semibold">
                        {image.title}
                      </h3>
                      {image.service && (
                        <p className="text-gray-300 text-sm">{image.service}</p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {selectedImage && (
          <div
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <div
              className="max-w-3xl w-full relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-10 right-0 text-light hover:text-primary transition"
              >
                <X size={32} />
              </button>
              <img
                src={selectedImage.image}
                alt={selectedImage.title}
                className="w-full h-auto rounded-lg"
              />
              {selectedImage.title && (
                <p className="text-center text-light mt-4 text-lg">
                  {selectedImage.title}
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default GalleryPage;
