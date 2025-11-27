import React from 'react';
import Slider from 'react-slick';
import { Link } from 'react-router-dom';
import styles from './HeroSection.module.css';
import tacomaImage from '../../assets/toyota-tacoma-2011.jpg';
import runnerImage from '../../assets/toyota-4runner-2004.jpg';
import crvImage from '../../assets/honda-crv-2005.jpg';

const vehicles = [
  {
    id: 1,
    title: 'Toyota Tacoma 2011',
    subtitle: 'Robusto y Confiable',
    description: 'Un pickup legendario, listo para cualquier aventura.',
    image: tacomaImage,
    specs: ['159 HP', '4 Cilindros', 'Automático'],
  },
  {
    id: 2,
    title: 'Toyota 4Runner 2004',
    subtitle: 'Aventura sin Límites',
    description: 'Un SUV familiar con la capacidad de un todoterreno.',
    image: runnerImage,
    specs: ['245 HP', 'V6', '4x4'],
  },
  {
    id: 3,
    title: 'Honda CR-V 2005',
    subtitle: 'Espacioso y Eficiente',
    description: 'El compañero ideal para la ciudad y los viajes largos.',
    image: crvImage,
    specs: ['160 HP', 'Real-Time 4WD', 'Automático'],
  },
];

const HeroSection = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    fade: true,
    cssEase: 'linear',
  };

  return (
    <Slider {...settings} className={styles.heroSlider}>
      {vehicles.map((vehicle, index) => (
        <div key={index}>
          <section
            className={styles.hero}
            style={{ backgroundImage: `url(${vehicle.image})` }}
          >
            <div className={styles.overlay}></div>
            <div className={styles.heroContent}>
              <div className={styles.textContainer}>
                <h1 className={styles.title}>{vehicle.title}</h1>
                <h2 className={styles.subtitle}>{vehicle.subtitle}</h2>
                <p className={styles.description}>{vehicle.description}</p>
                <Link to={`/vehicle/${vehicle.id}`} className={styles.ctaButton}>
                  Ver Detalles
                </Link>
              </div>
            </div>
            <div className={styles.quickSpecs}>
              {vehicle.specs.map((spec, i) => (
                <span key={i}>{spec}</span>
              ))}
            </div>
          </section>
        </div>
      ))}
    </Slider>
  );
};

export default HeroSection;