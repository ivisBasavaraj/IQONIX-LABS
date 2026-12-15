import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Container } from '../common/Container';
import heroStemImg from '../../assets/images/hero-stem.png';

export const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="relative w-full bg-surface-container-low/40 overflow-hidden pt-2 sm:pt-4 lg:pt-5 pb-10 sm:pb-12 lg:pb-14 border-b border-primary-container/10"
    >
      {/* Decorative aerospace grid lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(23,105,224,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(23,105,224,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <Container className="relative w-full">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-6 lg:gap-8 items-center">
          {/* Hero Text Content (Left Column) */}
          <div className="md:col-span-6 lg:col-span-5 flex flex-col items-start space-y-4 sm:space-y-5">
            {/* Pill Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-on-tertiary-container border border-primary-container/20 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-primary-container animate-pulse" />
              <span className="text-caption-caps font-bold text-primary">
                Grades 5–10 CBSE & ICSE Aligned
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-hero-title font-bold tracking-tight text-on-surface max-w-xl">
              Hands-on Robotics, Aeronautics & STEM Education
            </h1>

            {/* Supporting Copy (SRS approved wording) */}
            <p className="text-body sm:text-subheading text-on-surface-variant max-w-lg leading-relaxed">
              Practical STEM education for school students, targeting CBSE and ICSE schools across Grades 5–10. Bridging textbook concepts with precision engineering laboratories.
            </p>

            {/* Action CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1 w-full sm:w-auto">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center h-11 px-6 rounded-lg bg-primary-container text-white text-btn font-semibold shadow-md hover:bg-secondary-container hover:shadow-[0_4px_16px_rgba(23,105,224,0.28)] transition-all gap-2"
              >
                <span>Request a Demo</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/programs"
                className="inline-flex items-center justify-center h-11 px-6 rounded-lg bg-surface-container-lowest text-primary-container border border-primary-container/20 text-btn font-semibold shadow-sm hover:bg-on-tertiary-container hover:border-primary-container/40 transition-all"
              >
                Explore Programs
              </Link>
            </div>

            {/* Micro Spec Bar */}
            <div className="grid grid-cols-3 gap-4 pt-4 sm:pt-5 w-full border-t border-primary-container/15">
              <div>
                <div className="text-caption-caps font-bold text-primary">
                  Target Level
                </div>
                <div className="text-sm sm:text-base font-semibold text-on-surface mt-1">
                  Grades 5–10
                </div>
              </div>
              <div>
                <div className="text-caption-caps font-bold text-primary">
                  Curricula
                </div>
                <div className="text-sm sm:text-base font-semibold text-on-surface mt-1">
                  CBSE & ICSE
                </div>
              </div>
              <div>
                <div className="text-caption-caps font-bold text-primary">
                  Methodology
                </div>
                <div className="text-sm sm:text-base font-semibold text-on-surface mt-1">
                  Project-Based
                </div>
              </div>
            </div>
          </div>

          {/* Hero Visual: Transparent STEM Education Illustration (Right Column) */}
          <div className="md:col-span-6 lg:col-span-7 relative flex justify-center items-center">
            {/* Subtle blue ambient glow behind the visual */}
            <div
              className="absolute inset-6 rounded-full bg-gradient-to-tr from-primary-container/15 via-brand-brightBlue/10 to-transparent blur-3xl pointer-events-none"
              aria-hidden="true"
            />
            <img
              src={heroStemImg}
              alt="IQONIX LABS futuristic STEM robot, floating learning cards, student, analytics graphics, and robotics project"
              className="relative w-full h-auto max-h-[380px] sm:max-h-[440px] lg:max-h-[540px] object-contain select-none drop-shadow-[0_14px_30px_rgba(23,105,224,0.12)]"
            />
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Hero;
