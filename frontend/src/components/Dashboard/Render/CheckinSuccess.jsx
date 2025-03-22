// import React, { useState, useEffect } from "react";

// const Offline = () => (
//   <div className="bg-green-200 p-2 flex items-center justify-center mt-6 rounded">
//     <div className="w-5 h-5 bg-success rounded-full flex items-center justify-center mr-2">
//       <span className="text-white text-xs">✓</span>
//     </div>
//     <span className="text-success-dark text-xs">Offline Mode Active</span>
//   </div>
// );

// const CheckinSuccess = () => {
//   const [isDesktop, setIsDesktop] = useState(false);
//   const [countdown, setCountdown] = useState(5);

//   // Sample guest data (in a real app, this would be passed via props/context)
//   const guest = {
//     name: "John & Jane Smith",
//     table: "Table 4",
//     guests: 2,
//     code: "SMITH01",
//     notes: "Bride's family",
//     specialRequests: ["Vegetarian meal", "High chair needed"],
//   };

//   // Event information
//   const eventName = "Deborah & 'Damilare";
//   const eventType = "Traditional Ceremony";
//   const venue = "St. Paul's Cathedral";
//   const isOfflineMode = true;

//   // Detect device type
//   useEffect(() => {
//     const checkDeviceType = () => {
//       setIsDesktop(window.innerWidth >= 1024);
//     };

//     checkDeviceType();
//     window.addEventListener("resize", checkDeviceType);
//     return () => window.removeEventListener("resize", checkDeviceType);
//   }, []);

//   // Countdown timer
//   useEffect(() => {
//     if (countdown > 0) {
//       const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
//       return () => clearTimeout(timer);
//     }
//   }, [countdown]);

//   // Navigation handlers
//   const handleBackToScanner = () => {
//     console.log("Navigate back to scanner");
//     // In a real app, use router navigation here
//   };

//   const handleNewCheckin = () => {
//     console.log("Start new check-in");
//     // In a real app, use router navigation here
//   };

//   const handleViewGuests = () => {
//     console.log("View guest list");
//     // In a real app, use router navigation here
//   };

//   // Current time for timestamp
//   const currentTime = new Date().toLocaleTimeString([], {
//     hour: "2-digit",
//     minute: "2-digit",
//   });

//   const currentDate = new Date().toLocaleDateString([], {
//     month: "short",
//     day: "numeric",
//     year: "numeric",
//   });

//   // Success Header Component
//   const SuccessHeader = () => (
//     <div className="text-center">
//       <div className="w-20 h-20 bg-success-light dark:bg-success-light/20 rounded-full mx-auto flex items-center justify-center mb-4">
//         <svg
//           width="40"
//           height="40"
//           viewBox="0 0 24 24"
//           fill="none"
//           stroke="#16A34A"
//           strokeWidth="3"
//           strokeLinecap="round"
//           strokeLinejoin="round"
//         >
//           <path d="M20 6L9 17l-5-5"></path>
//         </svg>
//       </div>
//       <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-1">
//         Check-in Complete
//       </h2>
//       <p className="text-neutral-800 dark:text-neutral-400">
//         Guest successfully checked in
//       </p>
//     </div>
//   );

//   // Guest Info Card Component
//   const GuestInfoCard = ({ guest }) => (
//     <div className="bg-white dark:bg-black rounded-lg shadow-sm p-5">
//       <h3 className="text-xl font-semibold text-neutral-900 dark:text-white mb-4">
//         {guest.name}
//       </h3>

//       <div className="grid grid-cols-2 gap-4 mb-4">
//         <div>
//           <p className="text-sm text-neutral-500 dark:text-neutral-100">
//             Table Assignment
//           </p>
//           <p className="font-medium text-neutral-900 dark:text-neutral-300">
//             {guest.table}
//           </p>
//         </div>
//         <div>
//           <p className="text-sm text-neutral-500 dark:text-neutral-100">
//             Number of Guests
//           </p>
//           <p className="font-medium text-neutral-900 dark:text-neutral-300">
//             {guest.guests} {guest.guests === 1 ? "Person" : "People"}
//           </p>
//         </div>
//         <div>
//           <p className="text-sm text-neutral-500 dark:text-neutral-100">
//             Guest Code
//           </p>
//           <p className="font-medium text-neutral-900 dark:text-neutral-300">
//             {guest.code}
//           </p>
//         </div>
//         <div>
//           <p className="text-sm text-neutral-500 dark:text-neutral-100">
//             Check-in Time
//           </p>
//           <p className="font-medium text-neutral-900 dark:text-neutral-300">
//             {currentTime}
//           </p>
//         </div>
//       </div>

//       {(guest.notes || guest.specialRequests?.length > 0) && (
//         <div className="mt-4">
//           {guest.notes && (
//             <div className="mb-3">
//               <p className="text-sm text-neutral-500 dark:text-neutral-500 mb-1">
//                 Notes
//               </p>
//               <p className="p-2 bg-neutral-100 dark:bg-neutral-200 rounded text-neutral-900 dark:text-neutral-500">
//                 {guest.notes}
//               </p>
//             </div>
//           )}

//           {guest.specialRequests?.length > 0 && (
//             <div>
//               <p className="text-sm text-neutral-500 dark:text-neutral-500 mb-1">
//                 Special Requests
//               </p>
//               <ul className="p-2 bg-neutral-100 dark:bg-neutral-200 rounded">
//                 {guest.specialRequests.map((request, index) => (
//                   <li
//                     key={index}
//                     className="flex items-start mb-1 last:mb-0 text-neutral-900 dark:text-neutral-500"
//                   >
//                     <span className="text-success dark:text-success-light mr-2">
//                       •
//                     </span>
//                     {request}
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           )}
//         </div>
//       )}

//       <div className="mt-5 text-center">
//         <p className="text-sm text-neutral-500 dark:text-neutral-500">
//           Redirecting to scanner in {countdown} seconds
//         </p>
//       </div>
//     </div>
//   );

//   // Action Buttons Component
//   const ActionButtons = () => (
//     <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
//       <button
//         onClick={handleBackToScanner}
//         className="px-4 py-3 bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 text-neutral-800 dark:text-neutral-200 rounded-lg flex items-center justify-center transition-colors"
//       >
//         <svg
//           width="18"
//           height="18"
//           viewBox="0 0 24 24"
//           fill="none"
//           stroke="currentColor"
//           strokeWidth="2"
//           strokeLinecap="round"
//           strokeLinejoin="round"
//           className="mr-2"
//         >
//           <path d="M19 12H5M12 19l-7-7 7-7" />
//         </svg>
//         <span className="font-medium">Back to Scanner</span>
//       </button>

//       <button
//         onClick={handleNewCheckin}
//         className="px-4 py-3 bg-primary-700 hover:bg-primary-800 dark:bg-primary-600 dark:hover:bg-primary-500 text-white rounded-lg flex items-center justify-center transition-colors"
//       >
//         <svg
//           width="18"
//           height="18"
//           viewBox="0 0 24 24"
//           fill="none"
//           stroke="currentColor"
//           strokeWidth="2"
//           strokeLinecap="round"
//           strokeLinejoin="round"
//           className="mr-2"
//         >
//           <circle cx="12" cy="12" r="10" />
//           <path d="M12 8v8M8 12h8" />
//         </svg>
//         <span className="font-medium">New Check-in</span>
//       </button>

//       <button
//         onClick={handleViewGuests}
//         className="px-4 py-3 bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 text-neutral-800 dark:text-neutral-200 rounded-lg flex items-center justify-center transition-colors"
//       >
//         <svg
//           width="18"
//           height="18"
//           viewBox="0 0 24 24"
//           fill="none"
//           stroke="currentColor"
//           strokeWidth="2"
//           strokeLinecap="round"
//           strokeLinejoin="round"
//           className="mr-2"
//         >
//           <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
//           <circle cx="9" cy="7" r="4" />
//           <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
//           <path d="M16 3.13a4 4 0 0 1 0 7.75" />
//         </svg>
//         <span className="font-medium">View Guest List</span>
//       </button>
//     </div>
//   );

//   // Check-in Confirmation Card Component
//   const CheckinConfirmationCard = () => (
//     <div className="bg-success-light dark:bg-success-light/10 rounded-lg p-4 flex items-center shadow-sm">
//       <div className="w-10 h-10 flex items-center justify-center mr-3">
//         <svg
//           width="24"
//           height="24"
//           viewBox="0 0 24 24"
//           fill="none"
//           xmlns="http://www.w3.org/2000/svg"
//         >
//           <path
//             d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
//             fill="#D1FAE5"
//             fillOpacity="0.3"
//             stroke="#D1FAE5"
//             strokeWidth="2"
//             strokeLinecap="round"
//             strokeLinejoin="round"
//           />
//           <path
//             d="M17.5 9L10.5 16L7 12.5"
//             stroke="#10B981"
//             strokeWidth="2"
//             strokeLinecap="round"
//             strokeLinejoin="round"
//           />
//         </svg>
//       </div>
//       <div>
//         <h4 className="font-medium text-success-dark">Check-in Recorded</h4>
//         <p className="text-sm text-success-dark dark:text-success-light/80">
//           {currentDate} at {currentTime}
//         </p>
//       </div>
//     </div>
//   );

//   // Event Info Component
//   const EventInfoCard = () => (
//     <div className="bg-white dark:bg-black rounded-lg shadow-sm p-4">
//       <div className="flex items-center">
//         <div className="w-12 h-12 bg-neutral-100 dark:bg-white dark:bg-opacity-10 rounded flex items-center justify-center mr-3">
//           <span className="text-neutral-400 dark:text-neutral-500 text-xs">
//             LOGO
//           </span>
//         </div>
//         <div>
//           <h2 className="text-base font-bold text-neutral-900 dark:text-white">
//             {eventName}
//           </h2>
//           <p className="text-xs text-neutral-600 dark:text-neutral-500">
//             {eventType}
//           </p>
//           <p className="text-xs text-neutral-600 dark:text-neutral-500">
//             {venue}
//           </p>
//         </div>
//       </div>
//     </div>
//   );

//   // Mobile Layout
//   const MobileLayout = () => (
//     <div className="flex flex-col min-h-screen bg-neutral-100 dark:bg-neutral-200">
//       {/* <header className="bg-white dark:bg-black p-3 shadow-sm">
//         <h1 className="text-lg font-bold text-neutral-900 dark:text-white text-center">Check-in Success</h1>
//       </header> */}

//       <div className="dark:bg-neutral-100 flex-1 p-4 space-y-4">
//         <SuccessHeader />
//         <GuestInfoCard guest={guest} />
//         <ActionButtons />
//       </div>

//       {/* Offline Mode Status */}
//       {isOfflineMode && <Offline />}
//     </div>
//   );

//   // Desktop Layout
//   const DesktopLayout = () => (
//     <div className="min-h-screen bg-neutral-100 dark:bg-neutral-200 flex">
//       <div className="max-w-4xl mx-auto w-full px-8 py-10">
//         <div className="grid grid-cols-3 gap-6">
//           <div className="col-span-2">
//             <div className="bg-white dark:bg-black rounded-lg shadow-sm p-6 mb-6">
//               <SuccessHeader />
//               <div className="mt-8">
//                 <GuestInfoCard guest={guest} />
//               </div>
//             </div>
//           </div>

//           <div className="col-span-1 space-y-6">
//             {/* <div className="flex justify-between items-start mb-6"> */}
//             {/* <h1 className="text-2xl font-bold text-neutral-900 dark:text-neutral-200">Check-in Success</h1> */}
//             <EventInfoCard />
//             {/* </div> */}
//             <CheckinConfirmationCard />

//             <div className="bg-white dark:bg-black rounded-lg shadow-sm p-4 space-y-4">
//               <h3 className="font-semibold text-neutral-800 dark:text-neutral-200">
//                 Actions
//               </h3>

//               <div className="grid grid-cols-1 gap-3">
//                 <button
//                   onClick={handleBackToScanner}
//                   className="px-4 py-3 bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-200 dark:hover:bg-neutral-100 text-neutral-800 dark:text-neutral-200 rounded-lg flex items-center justify-center transition-colors"
//                 >
//                   <svg
//                     width="18"
//                     height="18"
//                     viewBox="0 0 24 24"
//                     fill="none"
//                     stroke="currentColor"
//                     strokeWidth="2"
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     className="mr-2"
//                   >
//                     <path d="M19 12H5M12 19l-7-7 7-7" />
//                   </svg>
//                   <span className="font-medium">Back to Scanner</span>
//                 </button>

//                 <button
//                   onClick={handleNewCheckin}
//                   className="px-4 py-3 bg-primary-700 hover:bg-primary-800 dark:bg-primary-600 dark:hover:bg-primary-500 text-white rounded-lg flex items-center justify-center transition-colors"
//                 >
//                   <svg
//                     width="18"
//                     height="18"
//                     viewBox="0 0 24 24"
//                     fill="none"
//                     stroke="currentColor"
//                     strokeWidth="2"
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     className="mr-2"
//                   >
//                     <circle cx="12" cy="12" r="10" />
//                     <path d="M12 8v8M8 12h8" />
//                   </svg>
//                   <span className="font-medium">New Check-in</span>
//                 </button>

//                 <button
//                   onClick={handleViewGuests}
//                   className="px-4 py-3 bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-200 dark:hover:bg-neutral-100 text-neutral-800 dark:text-neutral-200 rounded-lg flex items-center justify-center transition-colors"
//                 >
//                   <svg
//                     width="18"
//                     height="18"
//                     viewBox="0 0 24 24"
//                     fill="none"
//                     stroke="currentColor"
//                     strokeWidth="2"
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     className="mr-2"
//                   >
//                     <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
//                     <circle cx="9" cy="7" r="4" />
//                     <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
//                     <path d="M16 3.13a4 4 0 0 1 0 7.75" />
//                   </svg>
//                   <span className="font-medium">View Guest List</span>
//                 </button>
//               </div>

//               <p className="text-sm text-center text-neutral-500 dark:text-neutral-500 pt-2 border-t dark:border-neutral-800">
//                 Redirecting to scanner in {countdown} seconds
//               </p>
//             </div>
//           </div>
//         </div>

//         {/* Offline Mode Status */}
//         {isOfflineMode && <Offline />}
//       </div>
//     </div>
//   );

//   return isDesktop ? <DesktopLayout /> : <MobileLayout />;
// };

// export default CheckinSuccess;

import React, { useState, useEffect } from "react";

// Reusable components
const Offline = () => (
  <div className="bg-green-200 p-2 flex items-center justify-center mt-6 rounded">
    <div className="w-5 h-5 bg-success rounded-full flex items-center justify-center mr-2">
      <span className="text-white text-xs">✓</span>
    </div>
    <span className="text-success-dark text-xs">Offline Mode Active</span>
  </div>
);

const SuccessHeader = () => (
  <div className="text-center">
    <div className="w-20 h-20 bg-success-light dark:bg-success-light/20 rounded-full mx-auto flex items-center justify-center mb-4">
      <svg
        width="40"
        height="40"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#16A34A"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20 6L9 17l-5-5"></path>
      </svg>
    </div>
    <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-1">
      Check-in Complete
    </h2>
    <p className="text-neutral-800 dark:text-neutral-400">
      Guest successfully checked in
    </p>
  </div>
);

const GuestInfoCard = ({ guest, countdown }) => (
  <div className="bg-white dark:bg-black rounded-lg shadow-sm p-5">
    <h3 className="text-xl font-semibold text-neutral-900 dark:text-white mb-4">
      {guest.name}
    </h3>

    <div className="grid grid-cols-2 gap-4 mb-4">
      <div>
        <p className="text-sm text-neutral-500 dark:text-neutral-100">
          Table Assignment
        </p>
        <p className="font-medium text-neutral-900 dark:text-neutral-300">
          {guest.table}
        </p>
      </div>
      <div>
        <p className="text-sm text-neutral-500 dark:text-neutral-100">
          Number of Guests
        </p>
        <p className="font-medium text-neutral-900 dark:text-neutral-300">
          {guest.guests} {guest.guests === 1 ? "Person" : "People"}
        </p>
      </div>
      <div>
        <p className="text-sm text-neutral-500 dark:text-neutral-100">
          Guest Code
        </p>
        <p className="font-medium text-neutral-900 dark:text-neutral-300">
          {guest.code}
        </p>
      </div>
      <div>
        <p className="text-sm text-neutral-500 dark:text-neutral-100">
          Check-in Time
        </p>
        <p className="font-medium text-neutral-900 dark:text-neutral-300">
          {new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </p>
      </div>
    </div>

    {(guest.notes || guest.specialRequests?.length > 0) && (
      <div className="mt-4">
        {guest.notes && (
          <div className="mb-3">
            <p className="text-sm text-neutral-500 dark:text-neutral-500 mb-1">
              Notes
            </p>
            <p className="p-2 bg-neutral-100 dark:bg-neutral-200 rounded text-neutral-900 dark:text-neutral-500">
              {guest.notes}
            </p>
          </div>
        )}

        {guest.specialRequests?.length > 0 && (
          <div>
            <p className="text-sm text-neutral-500 dark:text-neutral-500 mb-1">
              Special Requests
            </p>
            <ul className="p-2 bg-neutral-100 dark:bg-neutral-200 rounded">
              {guest.specialRequests.map((request, index) => (
                <li
                  key={index}
                  className="flex items-start mb-1 last:mb-0 text-neutral-900 dark:text-neutral-500"
                >
                  <span className="text-success dark:text-success-light mr-2">
                    •
                  </span>
                  {request}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    )}

    <div className="mt-5 text-center">
      <p className="text-sm text-neutral-500 dark:text-neutral-500">
        Redirecting to scanner in {countdown} seconds
      </p>
    </div>
  </div>
);

const CheckinConfirmationCard = () => {
  const currentTime = new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  const currentDate = new Date().toLocaleDateString([], {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="bg-success-light dark:bg-success-light/10 rounded-lg p-4 flex items-center shadow-sm">
      <div className="w-10 h-10 flex items-center justify-center mr-3">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
            fill="#D1FAE5"
            fillOpacity="0.3"
            stroke="#D1FAE5"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M17.5 9L10.5 16L7 12.5"
            stroke="#10B981"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <div>
        <h4 className="font-medium text-success-dark">Check-in Recorded</h4>
        <p className="text-sm text-success-dark dark:text-success-light/80">
          {currentDate} at {currentTime}
        </p>
      </div>
    </div>
  );
};

const EventInfoCard = ({ eventName, eventType, venue }) => (
  <div className="bg-white dark:bg-black rounded-lg shadow-sm p-4">
    <div className="flex items-center">
      <div className="w-12 h-12 bg-neutral-100 dark:bg-white dark:bg-opacity-10 rounded flex items-center justify-center mr-3">
        <span className="text-neutral-400 dark:text-neutral-500 text-xs">
          LOGO
        </span>
      </div>
      <div>
        <h2 className="text-base font-bold text-neutral-900 dark:text-white">
          {eventName}
        </h2>
        <p className="text-xs text-neutral-600 dark:text-neutral-500">
          {eventType}
        </p>
        <p className="text-xs text-neutral-600 dark:text-neutral-500">
          {venue}
        </p>
      </div>
    </div>
  </div>
);

// Using the exact styles from your desktop version
const ActionsCard = ({ 
  countdown, 
  handleBackToScanner, 
  handleNewCheckin, 
  handleViewGuests
}) => {
  return (
    <div className="bg-white dark:bg-black rounded-lg shadow-sm p-4 space-y-4">
      <h3 className="font-semibold text-neutral-800 dark:text-neutral-200">
        Actions
      </h3>

      <div className="grid grid-cols-1 gap-3">
        <button
          onClick={handleBackToScanner}
          className="px-4 py-3 bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-200 dark:hover:bg-neutral-100 text-neutral-800 dark:text-neutral-200 rounded-lg flex items-center justify-center transition-colors"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="mr-2"
          >
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          <span className="font-medium">Back to Scanner</span>
        </button>

        <button
          onClick={handleNewCheckin}
          className="px-4 py-3 bg-primary-700 hover:bg-primary-800 dark:bg-primary-600 dark:hover:bg-primary-500 text-white rounded-lg flex items-center justify-center transition-colors"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="mr-2"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M12 8v8M8 12h8" />
          </svg>
          <span className="font-medium">New Check-in</span>
        </button>

        <button
          onClick={handleViewGuests}
          className="px-4 py-3 bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-200 dark:hover:bg-neutral-100 text-neutral-800 dark:text-neutral-200 rounded-lg flex items-center justify-center transition-colors"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="mr-2"
          >
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
          </svg>
          <span className="font-medium">View Guest List</span>
        </button>
      </div>

      <p className="text-sm text-center text-neutral-500 dark:text-neutral-500 pt-2 border-t dark:border-neutral-800">
        Redirecting to scanner in {countdown} seconds
      </p>
    </div>
  );
};

const CheckinSuccess = () => {
  const [isDesktop, setIsDesktop] = useState(false);
  const [countdown, setCountdown] = useState(5);

  // Sample guest data (in a real app, this would be passed via props/context)
  const guest = {
    name: "John & Jane Smith",
    table: "Table 4",
    guests: 2,
    code: "SMITH01",
    notes: "Bride's family",
    specialRequests: ["Vegetarian meal", "High chair needed"],
  };

  // Event information
  const eventName = "Deborah & 'Damilare";
  const eventType = "Traditional Ceremony";
  const venue = "St. Paul's Cathedral";
  const isOfflineMode = true;

  // Detect device type
  useEffect(() => {
    const checkDeviceType = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };

    checkDeviceType();
    window.addEventListener("resize", checkDeviceType);
    return () => window.removeEventListener("resize", checkDeviceType);
  }, []);

  // Countdown timer
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  // Navigation handlers
  const handleBackToScanner = () => {
    console.log("Navigate back to scanner");
    // In a real app, use router navigation here
  };

  const handleNewCheckin = () => {
    console.log("Start new check-in");
    // In a real app, use router navigation here
  };

  const handleViewGuests = () => {
    console.log("View guest list");
    // In a real app, use router navigation here
  };

  // Mobile Layout
  const MobileLayout = () => (
    <div className="flex flex-col min-h-screen bg-neutral-100 dark:bg-neutral-200">
      <div className="dark:bg-neutral-100 flex-1 p-4 space-y-4">
        <SuccessHeader />
        <GuestInfoCard guest={guest} countdown={countdown} />
        <ActionsCard 
          countdown={countdown}
          handleBackToScanner={handleBackToScanner}
          handleNewCheckin={handleNewCheckin}
          handleViewGuests={handleViewGuests}
        />
      </div>

      {isOfflineMode && <Offline />}
    </div>
  );

  // Desktop Layout
  const DesktopLayout = () => (
    <div className="min-h-screen bg-neutral-100 dark:bg-neutral-200 flex">
      <div className="max-w-4xl mx-auto w-full px-8 py-10">
        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-2">
            <div className="bg-white dark:bg-black rounded-lg shadow-sm p-6 mb-6">
              <SuccessHeader />
              <div className="mt-8">
                <GuestInfoCard guest={guest} countdown={countdown} />
              </div>
            </div>
          </div>

          <div className="col-span-1 space-y-6">
            <EventInfoCard 
              eventName={eventName}
              eventType={eventType}
              venue={venue}
            />
            <CheckinConfirmationCard />
            <ActionsCard 
              countdown={countdown}
              handleBackToScanner={handleBackToScanner}
              handleNewCheckin={handleNewCheckin}
              handleViewGuests={handleViewGuests}
            />
          </div>
        </div>

        {isOfflineMode && <Offline />}
      </div>
    </div>
  );

  return isDesktop ? <DesktopLayout /> : <MobileLayout />;
};

export default CheckinSuccess;