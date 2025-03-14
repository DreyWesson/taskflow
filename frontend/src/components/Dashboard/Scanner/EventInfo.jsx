const EventInfo = ({ name, type, venue, size }) => {
    const isMobile = size === 'small';
    
    return (
      <div className={`${isMobile ? 'm-3' : 'p-4'} bg-white rounded-lg shadow-sm overflow-hidden`}>
        <div className={`${isMobile ? 'p-3' : 'p-4'} flex items-center`}>
          <div className={`${isMobile ? 'w-12 h-12' : 'w-16 h-16'} bg-gray-100 rounded flex items-center justify-center ${isMobile ? 'mr-3' : 'mr-4'}`}>
            <span className={`text-gray-400 ${isMobile ? 'text-xs' : 'text-sm'}`}>LOGO</span>
          </div>
          <div>
            <h2 className={`${isMobile ? 'text-base' : 'text-xl'} font-bold text-gray-800`}>{name}</h2>
            <p className={`text-gray-600 ${isMobile ? 'text-xs' : ''}`}>{type}</p>
            <p className={`text-gray-600 ${isMobile ? 'text-xs' : ''}`}>{venue}</p>
          </div>
        </div>
      </div>
    );
  };


  export default EventInfo;