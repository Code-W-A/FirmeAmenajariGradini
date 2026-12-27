import Image from "next/image";

// Single hero image (was a one-slide react-slick carousel with a CSS
// background): now a real <img> the browser discovers early, sized per
// viewport and preloaded as the likely LCP element.
const HeroSlider = () => {
  return (
    <div className="slide slide-one position-relative overflow-hidden">
      <Image
        src="/assets/images/header-categorie.jpg"
        alt=""
        fill
        preload
        fetchPriority="high"
        sizes="100vw"
        style={{ objectFit: "cover" }}
      />
    </div>
  );
};

export default HeroSlider;
