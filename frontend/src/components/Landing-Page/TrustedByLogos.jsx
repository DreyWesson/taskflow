import React from 'react';

const TrustedByLogos = () => {
  return (
    <div className="mt-16 md:mt-24 text-center">
      <p className="text-sm text-gray-500 uppercase tracking-wider mb-6">Trusted by event planners worldwide</p>
      <div className="flex flex-wrap justify-center items-center gap-8 opacity-70">
        <div className="h-8">
          <svg className="h-full" viewBox="0 0 100 30" fill="currentColor">
            <rect x="0" y="0" width="100" height="30" fill="none"/>
            <text x="10" y="20" fontSize="15" fontWeight="bold">COMPANY 1</text>
          </svg>
        </div>
        <div className="h-8">
          <svg className="h-full" viewBox="0 0 100 30" fill="currentColor">
            <rect x="0" y="0" width="100" height="30" fill="none"/>
            <text x="10" y="20" fontSize="15" fontWeight="bold">COMPANY 2</text>
          </svg>
        </div>
        <div className="h-8">
          <svg className="h-full" viewBox="0 0 100 30" fill="currentColor">
            <rect x="0" y="0" width="100" height="30" fill="none"/>
            <text x="10" y="20" fontSize="15" fontWeight="bold">COMPANY 3</text>
          </svg>
        </div>
        <div className="h-8">
          <svg className="h-full" viewBox="0 0 100 30" fill="currentColor">
            <rect x="0" y="0" width="100" height="30" fill="none"/>
            <text x="10" y="20" fontSize="15" fontWeight="bold">COMPANY 4</text>
          </svg>
        </div>
      </div>
    </div>
  );
};

export default TrustedByLogos;