'use client';

import React from 'react';
import Hero from './internals/Hero';
import WorkforceSupport from './internals/WorkforceSupport';
import UptickJourney from './internals/UptickJourney';
import WhoWeServe from './internals/WhoWeServe';
import Traction from './internals/Traction';
import Programs from './internals/Programs';
import Testimonials from './internals/Testimonials';
import FinalCTA from './internals/FinalCTA';

const NewHomePage = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <WorkforceSupport />
      <UptickJourney />
      <WhoWeServe />
      <Traction />
      <Programs />
      <Testimonials />
      <FinalCTA />
    </div>
  );
};

export default NewHomePage;
