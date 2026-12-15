import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Container } from '../common/Container';
import { SectionHeading } from '../common/SectionHeading';
import roboticsImg from '../../assets/images/offer-robotics.png';
import aeronauticsImg from '../../assets/images/offer-aeronautics.png';
import codingImg from '../../assets/images/offer-coding.png';
import stemImg from '../../assets/images/offer-stem.png';

export const WhatWeOfferPreview: React.FC = () => {
  const offerings = [
    {
      id: 'robotics',
      num: '01',
      title: 'Robotics',
      badge: 'Kinematic Systems',
      description:
        'Multi-axis mechanics, sensor-actuator integration, and microcontroller assembly built from raw structural and drive components.',
      image: roboticsImg,
      imageAlt: '3D robotic arm and autonomous rover engineering module',
    },
    {
      id: 'aeronautics',
      num: '02',
      title: 'Aeronautics',
      badge: 'Flight Dynamics',
      description:
        'Flight physics, airfoil contour testing, drone electronics, and live telemetry instrumentation mapped to Newtonian mechanics.',
      image: aeronauticsImg,
      imageAlt: '3D aeronautics propeller aircraft engineering module',
    },
    {
      id: 'programming',
      num: '03',
      title: 'Programming / Coding',
      badge: 'Hardware Scripting',
      description:
        'Computational logic and embedded firmware scripting where code immediately drives tangible real-world actuators and sensor loops.',
      image: codingImg,
      imageAlt: '3D glowing coding microchip hardware scripting module',
    },
    {
      id: 'stem-learning',
      num: '04',
      title: 'Related STEM Learning',
      badge: 'Applied Physics & Math',
      description:
        'Interdisciplinary investigations connecting physics, mathematical modeling, and environmental sensing through tactile lab setups.',
      image: stemImg,
      imageAlt: '3D atom model and science laboratory equipment module',
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-surface-bright/40 relative border-b border-primary-container/10">
      <Container>
        <SectionHeading
          tag="Educational Offerings"
          title="What We Offer"
          description="Four interconnected disciplines engineered specifically for CBSE and ICSE school students in Grades 5–10 to build foundational technical intuition."
          action={
            <Link
              to="/programs"
              className="inline-flex items-center gap-2 text-btn font-semibold text-primary-container hover:text-secondary-container transition-colors group"
            >
              <span>View All Programs</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          }
        />

        <div className="pt-12 sm:pt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-20 lg:gap-y-6">
          {offerings.map((item) => (
            <div
              key={item.id}
              className="group relative flex flex-col justify-between pt-4 px-6 sm:px-7 pb-6 sm:pb-7 rounded-3xl bg-white/95 backdrop-blur-sm border border-primary-container/15 hover:border-primary-container/40 shadow-[0_8px_28px_rgba(0,27,64,0.06)] hover:shadow-[0_18px_44px_rgba(23,105,224,0.14)] transition-all duration-300"
            >
              <div>
                {/* Floating 3D Illustration overlapping top card edge */}
                <div className="relative -mt-16 sm:-mt-20 mb-5 h-44 sm:h-48 flex items-end justify-center pointer-events-none">
                  {/* Ambient blue under-glow */}
                  <div
                    className="absolute bottom-1 w-36 h-8 rounded-full bg-primary-container/20 blur-xl transition-opacity duration-300 group-hover:opacity-90"
                    aria-hidden="true"
                  />
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    className="relative h-full w-auto object-contain select-none drop-shadow-[0_14px_22px_rgba(23,105,224,0.22)] transition-transform duration-300 ease-out group-hover:-translate-y-2 group-hover:scale-[1.03]"
                  />
                </div>

                {/* Badge and Numbering */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="inline-block px-2.5 py-0.5 rounded-full text-caption-caps font-bold bg-on-tertiary-container text-primary">
                    {item.badge}
                  </div>
                  <span className="text-xs font-bold text-on-surface-variant/50 tracking-wider">
                    {item.num}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-card-title font-semibold text-on-surface mb-2.5 tracking-tight group-hover:text-primary transition-colors">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-body-sm text-on-surface-variant leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Footer link */}
              <div className="pt-6 mt-6 border-t border-primary-container/10 flex items-center justify-between">
                <span className="text-caption font-semibold text-on-surface-variant/80">
                  Grades 5–10
                </span>
                <Link
                  to="/programs"
                  className="inline-flex items-center gap-1 text-caption-caps font-bold text-primary group-hover:text-secondary-container transition-colors"
                >
                  <span>Curriculum</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile View All CTA */}
        <div className="mt-10 text-center md:hidden">
          <Link
            to="/programs"
            className="inline-flex items-center justify-center h-11 px-6 rounded-lg bg-surface-container-low text-primary-container border border-primary-container/20 text-btn font-semibold shadow-sm w-full gap-2"
          >
            <span>View All Programs</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
};

export default WhatWeOfferPreview;
