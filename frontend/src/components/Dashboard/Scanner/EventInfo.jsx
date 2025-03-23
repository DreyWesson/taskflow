const EventInfo = ({ name, type, venue, size }) => {
    const isMobile = size === 'small';
    
    return (
      <div className={`${isMobile ? 'm-3' : 'p-4'} bg-white dark:bg-neutral-200 rounded-lg shadow-sm overflow-hidden`}>
        <div className={`${isMobile ? 'p-3' : 'p-4'} flex items-center text-gray-100`}>
          <div className={`${isMobile ? 'w-12 h-12' : 'w-16 h-16'} bg-neutral-100 dark:bg-neutral-500 rounded flex items-center justify-center ${isMobile ? 'mr-3' : 'mr-4'}`}>
            <span className={`text-gray-600 ${isMobile ? 'text-xs' : 'text-sm'}`}>LOGO</span>
          </div>
          <div>
            <h2 className={`${isMobile ? 'text-base' : 'text-xl'} font-bold text-gray-800`}>{name}</h2>
            <p className={`text-gray-600 dark:text-neutral-500 ${isMobile ? 'text-xs' : ''}`}>{type}</p>
            <p className={`text-gray-600 dark:text-neutral-500 ${isMobile ? 'text-xs' : ''}`}>{venue}</p>
          </div>
        </div>
      </div>
    );
  };


  export default EventInfo;