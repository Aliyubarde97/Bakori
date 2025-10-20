// CarouselHeroV2.jsx
import React, { useState, useEffect } from 'react';

const slidesV2 = [
  {
    title: "A Nation United: Progress for All",
    description: "Driving forward with policies that empower communities, protect our environment, and secure a prosperous future.",
    callToAction: "Explore Our National Vision",
    link: "#national-vision",
    image: "https://scontent.fbni1-2.fna.fbcdn.net/v/t39.30808-6/556862227_24408093792225120_838119312789992436_n.jpg?_nc_cat=101&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeGSc6KfGdHiv_P-rDryQ4sAIKAdtryZzCMgoB22vJnMI_zaID4qstyrrHPTaR43-pYLfwwW9DSrOo0JJGkEDyPi&_nc_ohc=wgU67kN8E6sQ7kNvwFVw7rS&_nc_oc=AdnfaoadeQ9XpEf31xXpNFgtLMgGanlKd_ySWWJNjIjvH42m-IRDjclZH6XGJaKtj2Y&_nc_zt=23&_nc_ht=scontent.fbni1-2.fna&_nc_gid=2AEhv0Hf74TS2Mbulq8TRg&oh=00_Afdm1L6yKMlr5ZU7FozW4gy8gIylFVxgJqGBppiXbsiBHA&oe=68FB8676" // Example of a generic, inspiring landscape
  },
  {
    title: "Strengthening Democracy, Together",
    description: "Upholding the values of freedom, justice, and participation to build a stronger, more inclusive society.",
    callToAction: "Get Involved & Make a Difference",
    link: "#get-involved",
    image: "https://scontent.fabv3-2.fna.fbcdn.net/v/t39.30808-6/555555503_1345040160968245_2350281314960986457_n.jpg?_nc_cat=104&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeHSgkwndGtrEIT6w7R4VL7lRub8uPWnYd5G5vy49adh3jK3WbxyATHvsOgdg9QfCxP8j31X9espnSzz4jGsZagB&_nc_ohc=nc-sNGvs9V0Q7kNvwGDL7vl&_nc_oc=Adn083D_h_5dHMYo-HHBH-1NJ2MIRbvcGay03vQyzfsuuq6C9kufxgh9iUg1u-DKBGA&_nc_zt=23&_nc_ht=scontent.fabv3-2.fna&_nc_gid=UhUJm2HCZxW8Ngt1_VC-9w&oh=00_AfdUawXNG0RnIbttz3WUzyCpuHenb2G7i9jXFfD4p_v4FQ&oe=68FA5F1C" // Example of a city skyline or parliament building
  },
  {
    title: "Global Leadership, Local Impact",
    description: "Engaging on the world stage while addressing the unique needs and challenges of every region.",
    callToAction: "Read Our International Policies",
    link: "#international-policies",
    image: "https://scontent.fbni1-2.fna.fbcdn.net/v/t39.30808-6/556366644_1342696987573176_406889072971969612_n.jpg?_nc_cat=101&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeHLmZg-Ahf54JIvWv3MA4e3peAjqyeFnL6l4COrJ4WcvsHmIs01MTTReYrBQE67a2qtjsyKbcpcvz_wJ4HH6_Rl&_nc_ohc=6UTrlR-_GuYQ7kNvwH8j6QE&_nc_oc=Adk0V7RA7IcV36XpqDPa1wxhs5TtahGZMwB9s6yUpykVHgu0hf-vdAFjOJNzXBCaO5E&_nc_zt=23&_nc_ht=scontent.fbni1-2.fna&_nc_gid=GeLrBeUjcWV7H0jjoLcoxQ&oh=00_Afdh9ZK9t0WHDp_oYDxyToxzXGgU9rvxTML5FQaUVX5MwA&oe=68FBB267" // Example of a global-themed image
  }
];

const CarouselHeroV2 = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prevSlide) => (prevSlide + 1) % slidesV2.length);
    }, 8000); // Changed to 8 seconds for a slightly slower pace
    return () => clearInterval(interval);
  }, []);

  const goToSlide = (index: React.SetStateAction<number>) => {
    setCurrentSlide(index);
  };

  return (
    <section className="relative h-screen overflow-hidden text-white">
      {/* Background gradient from your original request */}
      <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-green-700 z-0"></div>

      {slidesV2.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out
                      ${index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
        >
          {/* Background Image with subtle overlay for depth and readability */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            {/* Darker overlay to ensure text readability */}
            <div className="absolute inset-0 bg-black opacity-50"></div>
          </div>

          {/* Content Container */}
          <div className="relative z-20 flex items-center justify-center h-full px-6">
            <div className="container mx-auto text-center max-w-4xl">
              <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight drop-shadow-xl">
                {slide.title}
              </h1>
              <p className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto font-light drop-shadow-lg">
                {slide.description}
              </p>
              <a
                href={slide.link}
                className="inline-block bg-white text-green-700 hover:bg-green-100 px-10 py-5 rounded-full text-xl font-bold transition duration-300 transform hover:scale-105 shadow-xl"
              >
                {slide.callToAction}
              </a>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Dots */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex space-x-4 z-30">
        {slidesV2.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-4 h-4 rounded-full bg-white transition-all duration-300
                        ${index === currentSlide ? 'opacity-100 scale-125' : 'opacity-60'}`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default CarouselHeroV2;