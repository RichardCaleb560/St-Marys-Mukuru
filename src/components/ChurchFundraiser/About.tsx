// components/About/About.tsx
import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';

const About: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  // Sample images - replace these with your actual images
  const churchImages = [
    {
      id: 1,
      src: "/About/church2.png",
      alt: "St. Mary's Catholic Parish before demolition",
      title: "The Original Church",
      description: "Our beloved church building that served the community for decades"
    },
    {
      id: 2,
      src: "/About/img-4.png",
      alt: "During demolition process",
      title: "Demolition Phase",
      description: "Making way for the new church building"
    },
    {
      id: 3,
      src: "/About/img-2.png",
      alt: "Phase 1 construction progress",
      title: "Phase 1 Construction",
      description: "Foundation work and initial structure"
    },
    {
      id: 4,
      src: "/About/img-1.png",
      alt: "Current construction progress",
      title: "Current Progress",
      description: "Ongoing work for Phase 2 construction"
    },
    {
      id: 5,
      src: "/About/Church.png",
      alt: "Architectural rendering of new church",
      title: "Future Vision",
      description: "Architectural design of the completed church"
    },
    {
      id: 6,
      src: "/About/congregation copy.png",
      alt: "Community gatherings during construction",
      title: "Community Spirit",
      description: "Our congregation remains united throughout this journey"
    }
  ];

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % churchImages.length);
  }, [churchImages.length]);

  // Auto-slide functionality
  useEffect(() => {
    if (isPaused) return;
    
    const interval = setInterval(() => {
      nextSlide();
    }, 3000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, [currentSlide, isPaused, nextSlide]);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + churchImages.length) % churchImages.length);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const openImageModal = (imageSrc: string) => {
    setSelectedImage(imageSrc);
  };

  const closeImageModal = () => {
    setSelectedImage(null);
  };

  return (
    <>
      <section id="about" className="about-section">
        <div className="container">
          <h2 className="section-title">About Our Mission</h2>
          <div className="about-content">
            <div className="about-text">
              <p>
                <strong>St. Mary&apos;s Catholic Parish in Mukuru</strong> is embarking on a significant journey of faith - 
                the construction of our new church. This sacred space will serve as a spiritual home for our growing community, 
                a place of worship, fellowship, and service.
              </p>
              <p>
                Our previous church building, which served our community faithfully for many years, has been demolished 
                to make way for this new, larger structure that will better accommodate our growing congregation and 
                expanded ministries.
              </p>
              <p>
                Our <strong>Charity Walk on October 18, 2025</strong>, is a pivotal fundraising event to support Phase 2 
                of this holy endeavor. We invite all members of our community and beyond to join us in this act of faith and generosity.
              </p>
              <p>
                Through your participation and donations, we will build not just a physical structure, but a lasting legacy of faith for generations to come.
              </p>
              
              <div className="construction-phases">
                <h3>Construction Phases</h3>
                <div className="phases-grid">
                  <div className="phase-card">
                    <div className="phase-number">1</div>
                    <h4>Demolition & Foundation</h4>
                    <p>Completed: Site preparation and foundation work</p>
                    <div className="phase-status completed">Completed</div>
                  </div>
                  <div className="phase-card">
                    <div className="phase-number">2</div>
                    <h4>Main Structure</h4>
                    <p>Current: Building walls, roof, and main structure</p>
                    <div className="phase-status current">Upcoming</div>
                  </div>
                 
                </div>
              </div>
            </div>
            
            <div className="about-carousel">
              <h3 className="carousel-title">Our Journey in Pictures</h3>
              <p className="carousel-description">
                Witness the transformation from our original church to the new spiritual home we&apos;re building together.
              </p>
              
              <div 
                className="carousel-container"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                onTouchStart={() => setIsPaused(true)}
                onTouchEnd={() => setTimeout(() => setIsPaused(false), 3000)}
              >
                <div 
                  className="carousel-track"
                  style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                >
                  {churchImages.map((image, index) => (
                    <div 
                      key={image.id} 
                      className="carousel-slide"
                      onClick={() => openImageModal(image.src)}
                    >
                      <div className="slide-image-container">
                        <Image 
                          src={image.src} 
                          alt={image.alt}
                          className="slide-image"
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          style={{ objectFit: 'cover' }}
                        />
                        <div className="slide-overlay">
                          <div className="slide-info">
                            <h4>{image.title}</h4>
                            <p>{image.description}</p>
                            <span className="slide-counter">
                              {index + 1} / {churchImages.length}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                {/* Navigation Arrows */}
                <button className="carousel-btn carousel-btn-prev" onClick={prevSlide} aria-label="Previous image">
                  <i className="fas fa-chevron-left"></i>
                </button>
                <button className="carousel-btn carousel-btn-next" onClick={nextSlide} aria-label="Next image">
                  <i className="fas fa-chevron-right"></i>
                </button>
                
                {/* Indicators */}
                <div className="carousel-indicators">
                  {churchImages.map((_, index) => (
                    <button
                      key={index}
                      className={`indicator ${index === currentSlide ? 'active' : ''}`}
                      onClick={() => goToSlide(index)}
                      aria-label={`Go to slide ${index + 1}`}
                    />
                  ))}
                </div>
              </div>
              
              {/* Thumbnail Navigation */}
              <div className="carousel-thumbnails">
                {churchImages.map((image, index) => (
                  <button
                    key={image.id}
                    className={`thumbnail ${index === currentSlide ? 'active' : ''}`}
                    onClick={() => goToSlide(index)}
                    aria-label={`View ${image.title}`}
                  >
                    <div className="thumbnail-image-container">
                      <Image 
                        src={image.src} 
                        alt={image.alt}
                        fill
                        sizes="50px"
                        style={{ objectFit: 'cover' }}
                      />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Image Modal */}
      {selectedImage && (
        <div className="image-modal-overlay" onClick={closeImageModal}>
          <div className="image-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-modal-btn" onClick={closeImageModal} aria-label="Close image">
              <i className="fas fa-times"></i>
            </button>
            <div className="enlarged-image-container">
              <Image 
                src={selectedImage} 
                alt="Enlarged view" 
                fill
                sizes="(max-width: 768px) 95vw, (max-width: 1200px) 85vw, 75vw"
                style={{ objectFit: 'contain' }}
              />
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .about-section {
          background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
        }
        
        .about-content {
          display: flex;
          flex-wrap: wrap;
          align-items: flex-start;
          gap: 40px;
        }
        
        .about-text {
          flex: 1;
          min-width: 300px;
        }
        
        .about-text p {
          margin-bottom: 20px;
          line-height: 1.7;
          color: #333;
          font-size: 1.1rem;
        }
        
        .about-text strong {
          color: #1a4b8c;
          font-weight: 600;
        }
        
        .construction-phases {
          margin-top: 40px;
          padding: 25px;
          background-color: #f8f9fa;
          border-radius: 10px;
          border-left: 4px solid #1a4b8c;
        }
        
        .construction-phases h3 {
          color: #1a4b8c;
          margin-bottom: 20px;
          font-size: 1.4rem;
          text-align: center;
        }
        
        .phases-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
          gap: 15px;
        }
        
        .phase-card {
          background: white;
          padding: 20px 15px;
          border-radius: 8px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
          text-align: center;
          position: relative;
          display: flex;
          flex-direction: column;
          height: 100%;
        }
        
        .phase-number {
          background: #1a4b8c;
          color: white;
          width: 35px;
          height: 35px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 12px;
          font-weight: bold;
          font-size: 0.9rem;
        }
        
        .phase-card h4 {
          color: #1a4b8c;
          margin-bottom: 8px;
          font-size: 1.1rem;
        }
        
        .phase-card p {
          font-size: 0.85rem;
          color: #666;
          margin: 0 0 12px 0;
          line-height: 1.4;
          flex-grow: 1;
        }
        
        .phase-status {
          display: inline-block;
          padding: 4px 10px;
          border-radius: 15px;
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
        }
        
        .phase-status.completed {
          background-color: #d4edda;
          color: #155724;
        }
        
        .phase-status.current {
          background-color: #fff3cd;
          color: #856404;
        }
        
        .phase-status.upcoming {
          background-color: #e2e3e5;
          color: #383d41;
        }
        
        .about-carousel {
          flex: 1;
          min-width: 300px;
          width: 100%;
        }
        
        .carousel-title {
          color: #1a4b8c;
          margin-bottom: 8px;
          font-size: 1.4rem;
          text-align: center;
        }
        
        .carousel-description {
          color: #666;
          margin-bottom: 25px;
          font-style: italic;
          text-align: center;
          font-size: 0.95rem;
        }
        
        .carousel-container {
          position: relative;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 6px 20px rgba(0,0,0,0.12);
          margin-bottom: 20px;
          max-width: 100%;
        }
        
        .carousel-track {
          display: flex;
          transition: transform 0.4s ease-in-out;
          width: 100%;
        }
        
        .carousel-slide {
          min-width: 100%;
          flex-shrink: 0;
          cursor: pointer;
        }
        
        .slide-image-container {
          position: relative;
          width: 100%;
          height: 0;
          padding-bottom: 56.25%; /* 16:9 aspect ratio */
          overflow: hidden;
        }
        
        .slide-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(
            to bottom,
            transparent 0%,
            rgba(26, 75, 140, 0.85) 100%
          );
          display: flex;
          align-items: flex-end;
          padding: 20px;
        }
        
        .slide-info h4 {
          color: white;
          margin: 0 0 6px 0;
          font-size: 1.2rem;
          font-weight: 600;
        }
        
        .slide-info p {
          color: rgba(255,255,255,0.95);
          margin: 0;
          font-size: 0.9rem;
          line-height: 1.4;
        }
        
        .slide-counter {
          position: absolute;
          top: 15px;
          right: 15px;
          background: rgba(0,0,0,0.7);
          color: white;
          padding: 4px 10px;
          border-radius: 12px;
          font-size: 0.8rem;
        }
        
        .carousel-btn {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          background: rgba(255,255,255,0.9);
          border: none;
          width: 44px;
          height: 44px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 1rem;
          color: #1a4b8c;
          box-shadow: 0 2px 8px rgba(0,0,0,0.15);
          z-index: 2;
        }
        
        .carousel-btn:hover {
          background: white;
          transform: translateY(-50%) scale(1.05);
        }
        
        .carousel-btn-prev {
          left: 12px;
        }
        
        .carousel-btn-next {
          right: 12px;
        }
        
        .carousel-indicators {
          position: absolute;
          bottom: 15px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          gap: 6px;
          z-index: 2;
        }
        
        .indicator {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          border: none;
          background: rgba(255,255,255,0.5);
          cursor: pointer;
          transition: all 0.3s ease;
          padding: 0;
        }
        
        .indicator.active {
          background: white;
          transform: scale(1.2);
        }
        
        .carousel-thumbnails {
          display: flex;
          gap: 8px;
          justify-content: center;
          flex-wrap: wrap;
          padding: 0 10px;
        }
        
        .thumbnail {
          width: 50px;
          height: 50px;
          border-radius: 6px;
          overflow: hidden;
          cursor: pointer;
          opacity: 0.6;
          transition: all 0.3s ease;
          border: 2px solid transparent;
          padding: 0;
          background: none;
          position: relative;
        }
        
        .thumbnail:hover {
          opacity: 0.8;
        }
        
        .thumbnail.active {
          opacity: 1;
          border-color: #1a4b8c;
        }
        
        .thumbnail-image-container {
          position: relative;
          width: 100%;
          height: 100%;
        }
        
        /* Image Modal Styles */
        .image-modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-color: rgba(0, 0, 0, 0.95);
          z-index: 1000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 15px;
        }
        
        .image-modal-content {
          position: relative;
          max-width: 95%;
          max-height: 95%;
          width: 100%;
          height: 100%;
        }
        
        .enlarged-image-container {
          position: relative;
          width: 100%;
          height: 100%;
        }
        
        .close-modal-btn {
          position: absolute;
          top: -45px;
          right: 0;
          background: none;
          border: none;
          color: white;
          font-size: 1.8rem;
          cursor: pointer;
          padding: 8px;
          border-radius: 50%;
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1001;
        }
        
        .close-modal-btn:hover {
          color: #d4af37;
          background: rgba(255,255,255,0.1);
        }
        
        section {
          padding: 50px 0;
        }
        
        .section-title {
          text-align: center;
          margin-bottom: 35px;
          color: #1a4b8c;
          font-size: 2rem;
          position: relative;
          padding: 0 15px;
        }
        
        .section-title:after {
          content: '';
          display: block;
          width: 70px;
          height: 3px;
          background-color: #d4af37;
          margin: 12px auto;
        }

        .container {
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 15px;
        }

        /* ===== RESPONSIVE DESIGN ===== */
        
        /* Large tablets and small laptops */
        @media (max-width: 1024px) {
          .about-content {
            gap: 35px;
          }
          
          .section-title {
            font-size: 1.8rem;
            margin-bottom: 30px;
          }
          
          section {
            padding: 40px 0;
          }
        }
        
        /* Tablets */
        @media (max-width: 768px) {
          .about-content {
            flex-direction: column;
            gap: 30px;
          }
          
          .about-text, .about-carousel {
            min-width: 100%;
          }
          
          .phases-grid {
            grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
            gap: 12px;
          }
          
          .phase-card {
            padding: 15px 12px;
          }
          
          .phase-card h4 {
            font-size: 1rem;
          }
          
          .phase-card p {
            font-size: 0.8rem;
          }
          
          .construction-phases {
            padding: 20px;
            margin-top: 30px;
          }
          
          .carousel-title {
            font-size: 1.3rem;
          }
          
          .carousel-description {
            font-size: 0.9rem;
            margin-bottom: 20px;
          }
          
          .carousel-btn {
            width: 40px;
            height: 40px;
            font-size: 0.9rem;
          }
          
          .carousel-btn-prev {
            left: 8px;
          }
          
          .carousel-btn-next {
            right: 8px;
          }
          
          .slide-info h4 {
            font-size: 1.1rem;
          }
          
          .slide-info p {
            font-size: 0.85rem;
          }
          
          .thumbnail {
            width: 45px;
            height: 45px;
          }
        }
        
        /* Mobile devices */
        @media (max-width: 480px) {
          .section-title {
            font-size: 1.6rem;
            margin-bottom: 25px;
          }
          
          section {
            padding: 30px 0;
          }
          
          .container {
            padding: 0 12px;
          }
          
          .about-text p {
            font-size: 1rem;
            margin-bottom: 16px;
          }
          
          .construction-phases {
            padding: 18px;
            margin-top: 25px;
          }
          
          .construction-phases h3 {
            font-size: 1.2rem;
            margin-bottom: 15px;
          }
          
          .phases-grid {
            grid-template-columns: 1fr;
            gap: 10px;
          }
          
          .phase-card {
            padding: 15px;
          }
          
          .carousel-container {
            border-radius: 8px;
          }
          
          .carousel-btn {
            width: 36px;
            height: 36px;
            font-size: 0.8rem;
          }
          
          .slide-overlay {
            padding: 15px;
          }
          
          .slide-info h4 {
            font-size: 1rem;
          }
          
          .slide-info p {
            font-size: 0.8rem;
          }
          
          .slide-counter {
            top: 10px;
            right: 10px;
            font-size: 0.75rem;
            padding: 3px 8px;
          }
          
          .carousel-indicators {
            bottom: 10px;
          }
          
          .indicator {
            width: 8px;
            height: 8px;
          }
          
          .carousel-thumbnails {
            gap: 6px;
          }
          
          .thumbnail {
            width: 40px;
            height: 40px;
          }
          
          .image-modal-overlay {
            padding: 10px;
          }
          
          .close-modal-btn {
            top: -40px;
            font-size: 1.5rem;
            width: 35px;
            height: 35px;
          }
        }
        
        /* Small mobile devices */
        @media (max-width: 360px) {
          .section-title {
            font-size: 1.4rem;
          }
          
          .about-text p {
            font-size: 0.95rem;
          }
          
          .phase-card {
            padding: 12px 10px;
          }
          
          .phase-number {
            width: 30px;
            height: 30px;
            font-size: 0.8rem;
          }
          
          .carousel-btn {
            width: 32px;
            height: 32px;
          }
          
          .thumbnail {
            width: 35px;
            height: 35px;
          }
        }
        
        /* Touch device optimizations */
        @media (hover: none) and (pointer: coarse) {
          .carousel-btn {
            background: rgba(255,255,255,0.95);
          }
          
          .thumbnail {
            opacity: 0.7;
          }
        }
      `}</style>
    </>
  );
};

export default About;