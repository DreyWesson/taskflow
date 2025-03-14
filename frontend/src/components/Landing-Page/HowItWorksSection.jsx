import React from 'react';
import TimelineStep from './common/TimelineStep';

const HowItWorksSection = () => {
  const steps = [
    {
      number: 1,
      title: "Create Your Event",
      description: "Set up your event details, create guest lists, and customize your event page.",
      imagePath: "/api/placeholder/320/160",
      imageAlt: "Create Event Interface",
      reverse: false
    },
    {
      number: 2,
      title: "Send Invitations",
      description: "Send digital invitations with QR codes for easy check-in. Track RSVPs in real time.",
      imagePath: "/api/placeholder/320/160",
      imageAlt: "Send Invitations Interface",
      reverse: true
    },
    {
      number: 3,
      title: "Manage Contributions",
      description: "Track financial contributions and gifts. Send automatic acknowledgments.",
      imagePath: "/api/placeholder/320/160",
      imageAlt: "Contribution Management Interface",
      reverse: false
    },
    {
      number: 4,
      title: "Day of Event",
      description: "Check in guests with QR scanner or manual entry. Works offline if your venue has connectivity issues.",
      imagePath: "/api/placeholder/320/160",
      imageAlt: "Day of Event Interface",
      reverse: true
    },
    {
      number: 5,
      title: "Post-Event Follow-up",
      description: "Share memories, send thank you notes, and collect feedback from your guests.",
      imagePath: "/api/placeholder/320/160",
      imageAlt: "Post-Event Interface",
      reverse: false
    }
  ];

  return (
    <section id="how-it-works" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">How Oporify Works</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            From planning to execution, Oporify streamlines your entire event management process.
          </p>
        </div>
        
        <div className="relative">
          {/* Timeline connector */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-red-100 ml-0 md:-ml-0.5 hidden sm:block"></div>
          
          <div className="space-y-12">
            {steps.map((step, index) => (
              <TimelineStep
                key={index}
                number={step.number}
                title={step.title}
                description={step.description}
                imagePath={step.imagePath}
                imageAlt={step.imageAlt}
                reverse={step.reverse}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;