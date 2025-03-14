import React from 'react';

// ============= COMPONENT LIBRARY =============

// Logo Component
const Logo = () => (
  <div className="flex items-center space-x-2">
    <div className="w-10 h-10 bg-red-500 rounded-lg flex items-center justify-center">
      <span className="text-white font-bold text-xl">O</span>
    </div>
    <span className="font-bold text-xl text-gray-800">oporify</span>
  </div>
);

// Button Component
const Button = ({ primary, text, onClick }) => (
  <button 
    onClick={onClick}
    className={`px-4 py-2 rounded-lg transition-colors ${
      primary 
        ? "bg-red-500 text-white hover:bg-red-600" 
        : "border border-red-500 text-red-500 hover:bg-red-50"
    }`}
  >
    {text}
  </button>
);

// Feature Card Component
const FeatureCard = ({ icon, title, description }) => (
  <div className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow">
    <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-4">
      {icon}
    </div>
    <h3 className="text-xl font-semibold mb-2">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </div>
);

// Section Title Component
const SectionTitle = ({ title, subtitle }) => (
  <div className="text-center mb-16">
    <h2 className="text-3xl font-bold mb-4">{title}</h2>
    <p className="text-lg text-gray-600 max-w-2xl mx-auto">{subtitle}</p>
  </div>
);

// Testimonial Card Component
const TestimonialCard = ({ quote, author, role }) => (
  <div className="bg-white rounded-lg shadow-sm p-6">
    <p className="text-gray-600 mb-4 italic">"{quote}"</p>
    <div className="flex items-center">
      <div className="w-10 h-10 bg-gray-200 rounded-full mr-3"></div>
      <div>
        <p className="font-semibold">{author}</p>
        <p className="text-sm text-gray-500">{role}</p>
      </div>
    </div>
  </div>
);

// ============= ICONS =============

const QrCodeIcon = () => (
  <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" 
      d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
  </svg>
);

const AttireIcon = () => (
  <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" 
      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);

const ContributionsIcon = () => (
  <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" 
      d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
  </svg>
);

const GiftsIcon = () => (
  <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" 
      d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
  </svg>
);

const OfflineIcon = () => (
  <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" 
      d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.14 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
  </svg>
);

const ChecklistIcon = () => (
  <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" 
      d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
  </svg>
);

const PostEventIcon = () => (
  <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" 
      d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" 
      d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

// ============= PAGE SECTIONS =============

// Navigation/Header Section
const Header = () => {
  return (
    <header className="bg-white shadow-sm">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Logo />
        
        <nav className="hidden md:flex space-x-6">
          <a href="#features" className="text-gray-600 hover:text-red-500">Features</a>
          <a href="#how-it-works" className="text-gray-600 hover:text-red-500">How It Works</a>
          <a href="#testimonials" className="text-gray-600 hover:text-red-500">Testimonials</a>
        </nav>
        
        <div className="flex items-center space-x-3">
          <a href="#" className="text-gray-600 hover:text-red-500">Login</a>
          <Button primary text="Get Started" onClick={() => {}} />
        </div>
      </div>
    </header>
  );
};

// Hero Section
const HeroSection = () => {
  return (
    <section className="py-16 bg-gradient-to-r from-gray-50 to-gray-100">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-10 md:mb-0">
            <h1 className="text-4xl font-bold mb-6">
              Seamless Event Management
              <span className="text-red-500 block mt-2">From Planning to Post-Event</span>
            </h1>
            <p className="text-gray-600 mb-8">
              Oporify helps you create memorable events with powerful guest management, 
              contribution tracking, and post-event services - all in one platform.
            </p>
            <div className="flex space-x-4">
              <Button primary text="Start Free Trial" onClick={() => {}} />
              <Button text="Watch Demo" onClick={() => {}} />
            </div>
          </div>
          
          <div className="md:w-1/2">
            <div className="relative">
              <div className="bg-white p-4 rounded-lg shadow-lg">
                <div className="bg-gray-200 h-64 rounded-lg flex items-center justify-center">
                  <span className="text-gray-500">Dashboard Preview</span>
                </div>
                
                <div className="absolute -top-4 -right-4 bg-white p-2 rounded-lg shadow">
                  <div className="flex items-center space-x-2 bg-gray-50 p-2 rounded">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Checked-in</p>
                      <p className="text-sm font-bold">148/185</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Features Section
const FeaturesSection = () => {
  const features = [
    {
      icon: <QrCodeIcon />,
      title: "QR Code & Manual Check-in",
      description: "Seamlessly check in guests with QR codes or manual entry. Works offline too."
    },
    {
      icon: <AttireIcon />,
      title: "Attire Management",
      description: "Coordinate attire choices for your event. Create group attire assignments."
    },
    {
      icon: <ContributionsIcon />,
      title: "Event Contributions",
      description: "Manage and track financial contributions to your event. Send thank you notes."
    },
    {
      icon: <GiftsIcon />,
      title: "Gift Management",
      description: "Catalog gifts received and send personalized thank you messages."
    },
    {
      icon: <OfflineIcon />,
      title: "Offline Check-in",
      description: "Never worry about venue connectivity issues with our offline mode."
    },
    {
      icon: <ChecklistIcon />,
      title: "Checklist Tracking",
      description: "Stay on top of your event planning with customizable checklists."
    },
    {
      icon: <PostEventIcon />,
      title: "Post-Event Services",
      description: "Photo sharing, feedback collection, and follow-up communication tools."
    }
  ];

  return (
    <section id="features" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <SectionTitle 
          title="Comprehensive Event Management" 
          subtitle="Everything you need to manage your event from start to finish, all in one platform."
        />
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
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

// How It Works Section
const HowItWorksSection = () => {
  const steps = [
    { 
      number: 1, 
      title: "Create Your Event", 
      description: "Set up your event details, create guest lists, and customize your event page."
    },
    { 
      number: 2, 
      title: "Send Invitations", 
      description: "Send digital invitations with QR codes for easy check-in. Track RSVPs in real-time."
    },
    { 
      number: 3, 
      title: "Manage Contributions", 
      description: "Track financial contributions and gifts. Send automatic acknowledgments."
    },
    { 
      number: 4, 
      title: "Day of Event", 
      description: "Check in guests with QR scanner or manual entry. Works offline if needed."
    },
    { 
      number: 5, 
      title: "Post-Event Follow-up", 
      description: "Share memories, send thank you notes, and collect feedback from your guests."
    }
  ];

  return (
    <section id="how-it-works" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <SectionTitle 
          title="How Oporify Works" 
          subtitle="From planning to execution, Oporify streamlines your entire event management process."
        />
        
        <div className="max-w-3xl mx-auto">
          {steps.map((step, index) => (
            <div key={index} className="flex mb-8 last:mb-0">
              <div className="mr-4 flex-shrink-0">
                <div className="w-10 h-10 bg-red-500 text-white rounded-full flex items-center justify-center font-bold">
                  {step.number}
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Testimonials Section
const TestimonialsSection = () => {
  const testimonials = [
    {
      quote: "Oporify made managing our wedding so much easier. The QR code check-in was seamless!",
      author: "Sarah & David",
      role: "Wedding, 185 Guests"
    },
    {
      quote: "The offline capabilities and comprehensive checklist feature make it stand out from other tools.",
      author: "Michael Rodriguez",
      role: "Corporate Events Planner"
    },
    {
      quote: "The contribution management feature helped us raise 30% more funds for our charity gala.",
      author: "Emily Johnson",
      role: "Charity Gala Coordinator"
    }
  ];

  return (
    <section id="testimonials" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <SectionTitle 
          title="What Event Planners Say" 
          subtitle="Don't take our word for it - hear from event planners who transformed their events with Oporify."
        />
        
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard 
              key={index}
              quote={testimonial.quote}
              author={testimonial.author}
              role={testimonial.role}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

// Call to Action Section
const CTASection = () => {
  return (
    <section className="py-16 bg-red-500 text-white">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Event Management?</h2>
        <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
          Join thousands of event planners who are creating seamless, memorable events with Oporify.
        </p>
        <button className="bg-white text-red-500 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors">
          Start Your Free Trial
        </button>
      </div>
    </section>
  );
};

// Footer Section
const Footer = () => {
  return (
    <footer className="bg-gray-800 text-gray-300 py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <Logo />
            <p className="mt-4">The complete event management platform that helps you create memorable experiences.</p>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-3">Product</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-white">Features</a></li>
              <li><a href="#" className="hover:text-white">Pricing</a></li>
              <li><a href="#" className="hover:text-white">Integrations</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-3">Resources</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-white">Blog</a></li>
              <li><a href="#" className="hover:text-white">Help Center</a></li>
              <li><a href="#" className="hover:text-white">Contact Us</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-3">Legal</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 flex justify-between">
          <p>© {new Date().getFullYear()} Oporify. All rights reserved.</p>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-white">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z" />
              </svg>
            </a>
            <a href="#" className="hover:text-white">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723 10.054 10.054 0 01-3.127 1.184 4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
              </svg>
            </a>
            <a href="#" className="hover:text-white">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// ============= MAIN COMPONENT =============

const OporifyLandingPage = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <HeroSection />
      <FeaturesSection />
      <HowItWorksSection />
      <TestimonialsSection />
      <CTASection />
      <Footer />
    </div>
  );
};

export default OporifyLandingPage;