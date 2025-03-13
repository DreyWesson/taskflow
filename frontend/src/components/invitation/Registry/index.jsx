import React from 'react';
import RegistryInformation from './RegistryInformation';
import MonetaryContribution from './MonetaryContribution';
import GiftIdeas from './GiftIdeas';

const RegistryAndContribution = ({ onViewFullRegistry }) => {
  return (
    <div className="mb-8">
      <MonetaryContribution />
      <GiftIdeas />
      <RegistryInformation onViewFullRegistry={onViewFullRegistry} />
    </div>
  );
};

export default RegistryAndContribution;