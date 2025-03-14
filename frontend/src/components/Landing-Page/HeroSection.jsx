import React from 'react';
import Button from './common/Button';
import TrustedByLogos from './common/TrustedByLogos';

const HeroSection = () => {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-10 md:mb-0">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Seamless Event Management<br/>
              <span className="text-red-500">From Planning to Post-Event</span>
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              Oporify helps you create memorable events with powerful guest management, 
              contribution tracking, and post-event services - all in one platform.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <Button primary href="#" text="Start Planning Your Event" />
              <Button secondary href="#demo" text="Request Demo" />
            </div>
          </div>
          <div className="md:w-1/2">
            <HeroImage />
          </div>
        </div>
        
        <TrustedByLogos />
      </div>
    </section>
  );
};

export default HeroSection;