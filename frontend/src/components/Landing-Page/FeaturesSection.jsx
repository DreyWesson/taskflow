import React from 'react';
import FeatureCard from './common/FeatureCard';

const FeaturesSection = () => {
  const features = [
    {
      icon: "qr-code",
      title: "QR Code & Manual Check-in",
      description: "Seamlessly check in guests with QR codes or manual entry. Works offline too, so you're never disrupted."
    },
    {
      icon: "checklist",
      title: "Checklist Tracking",
      description: "Stay on top of your event planning with customizable checklists. Track progress and never miss a deadline."
    },
    {
      icon: "contributions",
      title: "Event Contributions",
      description: "Manage and track financial contributions to your event. Send thank you notes automatically."
    },
    {
      icon: "gifts",
      title: "Gift Management",
      description: "Catalog gifts received and send personalized thank you messages. Monetize gifts with ease."
    },
    {
      icon: "attire",
      title: "Attire Management",
      description: "Coordinate attire choices for your event. Create group attire assignments and track status."
    },
    {
      icon: "post-event",
      title: "Post-Event Services",
      description: "Extend your event experience with photo sharing, guest feedback collection, and post-event communication."
    }
  ];

  return (
    <section id="features" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Comprehensive Event Management</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Everything you need to manage your event from start to finish, all in one platform.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard 
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;