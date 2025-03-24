// // import useEventDashboard from "../../../hooks/useEventDashboard";
// // import React from 'react';
// // import { Calendar, ChevronRight, Users, LayoutGrid, Star, Settings, Menu, X, PlusCircle, Search, ChevronsLeft, ChevronsRight, UserCheck, Loader, MapPin, BarChart2 } from 'lucide-react';

// // const EventSettings = () => {
// //     const {
// //         activeTab,
// //         sidebarCollapsed,
// //         currentEvent,
// //         upcomingEvents,
// //         pastEvents,
// //         tables,
// //         vips,
// //         asoEbi,
// //         guests,
// //         keyMetrics,
// //         navigateToTab,
// //         toggleSidebar,
// //         selectEvent,
// //         checkInGuest,
// //         addGuest,
// //         assignGuestToTable
// //       } = useEventDashboard();
// //     return (
// //       <div className="bg-white rounded-lg shadow p-6">
// //         <h2 className="text-2xl font-bold mb-6">Settings</h2>
        
// //         <div className="space-y-8">
// //           <div>
// //             <h3 className="text-lg font-medium mb-4">Account Settings</h3>
// //             <div className="border rounded-lg p-6">
// //               <div className="flex items-center mb-6">
// //                 <div className="w-16 h-16 bg-gray-200 rounded-full"></div>
// //                 <div className="ml-4">
// //                   <h4 className="font-bold">Admin User</h4>
// //                   <p className="text-gray-600">admin@owambepro.com</p>
// //                 </div>
// //                 <button className="ml-auto px-4 py-2 border rounded-lg hover:bg-gray-50">
// //                   Change Photo
// //                 </button>
// //               </div>
              
// //               <div className="grid grid-cols-2 gap-6">
// //                 <div>
// //                   <label className="block text-gray-700 mb-2">Full Name</label>
// //                   <input 
// //                     type="text" 
// //                     className="w-full border rounded-lg p-2" 
// //                     defaultValue="Admin User"
// //                   />
// //                 </div>
// //                 <div>
// //                   <label className="block text-gray-700 mb-2">Email Address</label>
// //                   <input 
// //                     type="email" 
// //                     className="w-full border rounded-lg p-2" 
// //                     defaultValue="admin@owambepro.com"
// //                   />
// //                 </div>
// //                 <div>
// //                   <label className="block text-gray-700 mb-2">Phone Number</label>
// //                   <input 
// //                     type="tel" 
// //                     className="w-full border rounded-lg p-2" 
// //                     defaultValue="+234 800 123 4567"
// //                   />
// //                 </div>
// //                 <div>
// //                   <label className="block text-gray-700 mb-2">Language</label>
// //                   <select className="w-full border rounded-lg p-2">
// //                     <option>English</option>
// //                     <option>Yoruba</option>
// //                     <option>Igbo</option>
// //                     <option>Hausa</option>
// //                   </select>
// //                 </div>
// //               </div>
              
// //               <div className="mt-6 flex justify-end">
// //                 <button className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600">
// //                   Save Changes
// //                 </button>
// //               </div>
// //             </div>
// //           </div>
          
// //           <div>
// //             <h3 className="text-lg font-medium mb-4">Event Settings</h3>
// //             <div className="border rounded-lg p-6">
// //               <div className="flex items-center mb-6">
// //                 <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center text-lg font-bold">
// //                   LOGO
// //                 </div>
// //                 <div className="ml-4">
// //                   <h4 className="font-bold">Owambe Pro Events</h4>
// //                   <p className="text-gray-600">Premium Event Management</p>
// //                 </div>
// //                 <button className="ml-auto px-4 py-2 border rounded-lg hover:bg-gray-50">
// //                   Change Logo
// //                 </button>
// //               </div>
              
// //               <div className="grid grid-cols-2 gap-6">
// //                 <div>
// //                   <label className="block text-gray-700 mb-2">Default Event Type</label>
// //                   <select className="w-full border rounded-lg p-2">
// //                     <option>Wedding</option>
// //                     <option>Corporate Event</option>
// //                     <option>Birthday</option>
// //                     <option>Other</option>
// //                   </select>
// //                 </div>
// //                 <div>
// //                   <label className="block text-gray-700 mb-2">Default Time Zone</label>
// //                   <select className="w-full border rounded-lg p-2">
// //                     <option>Africa/Lagos (GMT+1)</option>
// //                     <option>Africa/Accra (GMT+0)</option>
// //                     <option>Europe/London (GMT+0)</option>
// //                     <option>America/New_York (GMT-5)</option>
// //                   </select>
// //                 </div>
// //                 <div>
// //                   <label className="block text-gray-700 mb-2">Default Currency</label>
// //                   <select className="w-full border rounded-lg p-2">
// //                     <option>Nigerian Naira (₦)</option>
// //                     <option>US Dollar ($)</option>
// //                     <option>Euro (€)</option>
// //                     <option>British Pound (£)</option>
// //                   </select>
// //                 </div>
// //                 <div>
// //                   <label className="block text-gray-700 mb-2">Email Notifications</label>
// //                   <div className="flex items-center space-x-4 mt-2">
// //                     <label className="flex items-center">
// //                       <input type="checkbox" className="mr-2" checked />
// //                       <span>Guest RSVPs</span>
// //                     </label>
// //                     <label className="flex items-center">
// //                       <input type="checkbox" className="mr-2" checked />
// //                       <span>Check-ins</span>
// //                     </label>
// //                   </div>
// //                 </div>
// //               </div>
              
// //               <div className="mt-6 flex justify-end">
// //                 <button className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600">
// //                   Save Changes
// //                 </button>
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       </div>
// //     );
// //   };
// //   export default EventSettings

// import useEventDashboard from "../../../hooks/useEventDashboard";
// import React, { useState } from 'react';
// import { Calendar, ChevronRight, Users, LayoutGrid, Star, Settings, Menu, X, PlusCircle, Search, ChevronsLeft, ChevronsRight, UserCheck, Loader, MapPin, BarChart2 } from 'lucide-react';

// const EventSettings = () => {
//     const {
//         activeTab,
//         sidebarCollapsed,
//         currentEvent,
//         upcomingEvents,
//         pastEvents,
//         tables,
//         vips,
//         asoEbi,
//         guests,
//         keyMetrics,
//         navigateToTab,
//         toggleSidebar,
//         selectEvent,
//         checkInGuest,
//         addGuest,
//         assignGuestToTable
//     } = useEventDashboard();
    
//     // Add state for form fields
//     const [accountInfo, setAccountInfo] = useState({
//         fullName: "Admin User",
//         email: "admin@owambepro.com",
//         phone: "+234 800 123 4567",
//         language: "English"
//     });
    
//     const [eventSettings, setEventSettings] = useState({
//         eventType: "Wedding",
//         timeZone: "Africa/Lagos (GMT+1)",
//         currency: "Nigerian Naira (₦)",
//     });
    
//     const [notifications, setNotifications] = useState({
//         guestRsvps: true,
//         checkIns: true
//     });
    
//     // Handle input changes for account info
//     const handleAccountInfoChange = (e) => {
//         const { name, value } = e.target;
//         setAccountInfo(prev => ({
//             ...prev,
//             [name]: value
//         }));
//     };
    
//     // Handle input changes for event settings
//     const handleEventSettingsChange = (e) => {
//         const { name, value } = e.target;
//         setEventSettings(prev => ({
//             ...prev,
//             [name]: value
//         }));
//     };
    
//     // Handle checkbox changes for notifications
//     const handleNotificationChange = (e) => {
//         const { name, checked } = e.target;
//         setNotifications(prev => ({
//             ...prev,
//             [name]: checked
//         }));
//     };
    
//     // Handle form submission
//     const handleSaveAccountChanges = (e) => {
//         e.preventDefault();
//         console.log("Saving account changes:", accountInfo);
//         // Here you would typically make an API call to save the changes
//     };
    
//     const handleSaveEventSettings = (e) => {
//         e.preventDefault();
//         console.log("Saving event settings:", eventSettings, notifications);
//         // Here you would typically make an API call to save the changes
//     };
    
//     return (
//       <div className="bg-white rounded-lg shadow p-6">
//         <h2 className="text-2xl font-bold mb-6">Settings</h2>
        
//         <div className="space-y-8">
//           <div>
//             <h3 className="text-lg font-medium mb-4">Account Settings</h3>
//             <form onSubmit={handleSaveAccountChanges} className="border rounded-lg p-6">
//               <div className="flex items-center mb-6">
//                 <div className="w-16 h-16 bg-gray-200 rounded-full"></div>
//                 <div className="ml-4">
//                   <h4 className="font-bold">Admin User</h4>
//                   <p className="text-gray-600">admin@owambepro.com</p>
//                 </div>
//                 <button type="button" className="ml-auto px-4 py-2 border rounded-lg hover:bg-gray-50">
//                   Change Photo
//                 </button>
//               </div>
              
//               <div className="grid grid-cols-2 gap-6">
//                 <div>
//                   <label className="block text-gray-700 mb-2">Full Name</label>
//                   <input 
//                     type="text" 
//                     name="fullName"
//                     className="w-full border rounded-lg p-2" 
//                     value={accountInfo.fullName}
//                     onChange={handleAccountInfoChange}
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-gray-700 mb-2">Email Address</label>
//                   <input 
//                     type="email" 
//                     name="email"
//                     className="w-full border rounded-lg p-2" 
//                     value={accountInfo.email}
//                     onChange={handleAccountInfoChange}
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-gray-700 mb-2">Phone Number</label>
//                   <input 
//                     type="tel" 
//                     name="phone"
//                     className="w-full border rounded-lg p-2" 
//                     value={accountInfo.phone}
//                     onChange={handleAccountInfoChange}
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-gray-700 mb-2">Language</label>
//                   <select 
//                     name="language"
//                     className="w-full border rounded-lg p-2"
//                     value={accountInfo.language}
//                     onChange={handleAccountInfoChange}
//                   >
//                     <option>English</option>
//                     <option>Yoruba</option>
//                     <option>Igbo</option>
//                     <option>Hausa</option>
//                   </select>
//                 </div>
//               </div>
              
//               <div className="mt-6 flex justify-end">
//                 <button 
//                   type="submit"
//                   className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
//                 >
//                   Save Changes
//                 </button>
//               </div>
//             </form>
//           </div>
          
//           <div>
//             <h3 className="text-lg font-medium mb-4">Event Settings</h3>
//             <form onSubmit={handleSaveEventSettings} className="border rounded-lg p-6">
//               <div className="flex items-center mb-6">
//                 <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center text-lg font-bold">
//                   LOGO
//                 </div>
//                 <div className="ml-4">
//                   <h4 className="font-bold">Owambe Pro Events</h4>
//                   <p className="text-gray-600">Premium Event Management</p>
//                 </div>
//                 <button type="button" className="ml-auto px-4 py-2 border rounded-lg hover:bg-gray-50">
//                   Change Logo
//                 </button>
//               </div>
              
//               <div className="grid grid-cols-2 gap-6">
//                 <div>
//                   <label className="block text-gray-700 mb-2">Default Event Type</label>
//                   <select 
//                     name="eventType"
//                     className="w-full border rounded-lg p-2"
//                     value={eventSettings.eventType}
//                     onChange={handleEventSettingsChange}
//                   >
//                     <option>Wedding</option>
//                     <option>Corporate Event</option>
//                     <option>Birthday</option>
//                     <option>Other</option>
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-gray-700 mb-2">Default Time Zone</label>
//                   <select 
//                     name="timeZone"
//                     className="w-full border rounded-lg p-2"
//                     value={eventSettings.timeZone}
//                     onChange={handleEventSettingsChange}
//                   >
//                     <option>Africa/Lagos (GMT+1)</option>
//                     <option>Africa/Accra (GMT+0)</option>
//                     <option>Europe/London (GMT+0)</option>
//                     <option>America/New_York (GMT-5)</option>
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-gray-700 mb-2">Default Currency</label>
//                   <select 
//                     name="currency"
//                     className="w-full border rounded-lg p-2"
//                     value={eventSettings.currency}
//                     onChange={handleEventSettingsChange}
//                   >
//                     <option>Nigerian Naira (₦)</option>
//                     <option>US Dollar ($)</option>
//                     <option>Euro (€)</option>
//                     <option>British Pound (£)</option>
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-gray-700 mb-2">Email Notifications</label>
//                   <div className="flex items-center space-x-4 mt-2">
//                     <label className="flex items-center">
//                       <input 
//                         type="checkbox" 
//                         className="mr-2" 
//                         name="guestRsvps"
//                         checked={notifications.guestRsvps} 
//                         onChange={handleNotificationChange}
//                       />
//                       <span>Guest RSVPs</span>
//                     </label>
//                     <label className="flex items-center">
//                       <input 
//                         type="checkbox" 
//                         className="mr-2" 
//                         name="checkIns"
//                         checked={notifications.checkIns} 
//                         onChange={handleNotificationChange}
//                       />
//                       <span>Check-ins</span>
//                     </label>
//                   </div>
//                 </div>
//               </div>
              
//               <div className="mt-6 flex justify-end">
//                 <button 
//                   type="submit"
//                   className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
//                 >
//                   Save Changes
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       </div>
//     );
//   };
  
//   export default EventSettings;
import useEventDashboard from "../../../hooks/useEventDashboard";
import React, { useState } from 'react';
import { Calendar, ChevronRight, Users, LayoutGrid, Star, Settings, Menu, X, PlusCircle, Search, ChevronsLeft, ChevronsRight, UserCheck, Loader, MapPin, BarChart2 } from 'lucide-react';

const EventSettings = () => {
    const {
        activeTab,
        sidebarCollapsed,
        currentEvent,
        upcomingEvents,
        pastEvents,
        tables,
        vips,
        asoEbi,
        guests,
        keyMetrics,
        navigateToTab,
        toggleSidebar,
        selectEvent,
        checkInGuest,
        addGuest,
        assignGuestToTable
    } = useEventDashboard();
    
    // Add state for form fields
    const [accountInfo, setAccountInfo] = useState({
        fullName: "Admin User",
        email: "admin@owambepro.com",
        phone: "+234 800 123 4567",
        language: "English"
    });
    
    const [eventSettings, setEventSettings] = useState({
        eventType: "Wedding",
        timeZone: "Africa/Lagos (GMT+1)",
        currency: "Nigerian Naira (₦)",
    });
    
    const [notifications, setNotifications] = useState({
        guestRsvps: true,
        checkIns: true
    });
    
    // Handle input changes for account info
    const handleAccountInfoChange = (e) => {
        const { name, value } = e.target;
        setAccountInfo(prev => ({
            ...prev,
            [name]: value
        }));
    };
    
    // Handle input changes for event settings
    const handleEventSettingsChange = (e) => {
        const { name, value } = e.target;
        setEventSettings(prev => ({
            ...prev,
            [name]: value
        }));
    };
    
    // Handle checkbox changes for notifications
    const handleNotificationChange = (e) => {
        const { name, checked } = e.target;
        setNotifications(prev => ({
            ...prev,
            [name]: checked
        }));
    };
    
    // Handle form submission
    const handleSaveAccountChanges = (e) => {
        e.preventDefault();
        console.log("Saving account changes:", accountInfo);
        // Here you would typically make an API call to save the changes
    };
    
    const handleSaveEventSettings = (e) => {
        e.preventDefault();
        console.log("Saving event settings:", eventSettings, notifications);
        // Here you would typically make an API call to save the changes
    };
    
    return (
      <div className="bg-white dark:bg-neutral-50 rounded-lg shadow border border-neutral-200 dark:border-neutral-200 p-6">
        <h2 className="text-2xl font-bold mb-6 text-neutral-800 dark:text-neutral-700">Settings</h2>
        
        <div className="space-y-8">
          <div>
            <h3 className="text-lg font-medium mb-4 text-neutral-700 dark:text-neutral-600">Account Settings</h3>
            <form onSubmit={handleSaveAccountChanges} className="border border-neutral-200 dark:border-neutral-300 rounded-lg p-6">
              <div className="flex flex-col sm:flex-row sm:items-center mb-6 gap-4">
                <div className="w-16 h-16 bg-neutral-200 dark:bg-neutral-300 rounded-full flex-shrink-0"></div>
                <div className="sm:ml-4">
                  <h4 className="font-bold text-neutral-800 dark:text-neutral-700">Admin User</h4>
                  <p className="text-neutral-600 dark:text-neutral-500">admin@owambepro.com</p>
                </div>
                <button 
                  type="button" 
                  className="sm:ml-auto px-4 py-2 border border-neutral-300 dark:border-neutral-300 rounded-lg text-neutral-700 dark:text-neutral-600 hover:bg-neutral-100 dark:hover:bg-neutral-200 transition-colors duration-normal"
                >
                  Change Photo
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-neutral-700 dark:text-neutral-600 mb-2">Full Name</label>
                  <input 
                    type="text" 
                    name="fullName"
                    className="w-full border border-neutral-300 dark:border-neutral-300 rounded-lg p-2 bg-transparent text-neutral-800 dark:text-neutral-700 focus:border-primary-800 dark:focus:border-primary-400 focus:outline-none transition-colors duration-normal" 
                    value={accountInfo.fullName}
                    onChange={handleAccountInfoChange}
                  />
                </div>
                <div>
                  <label className="block text-neutral-700 dark:text-neutral-600 mb-2">Email Address</label>
                  <input 
                    type="email" 
                    name="email"
                    className="w-full border border-neutral-300 dark:border-neutral-300 rounded-lg p-2 bg-transparent text-neutral-800 dark:text-neutral-700 focus:border-primary-800 dark:focus:border-primary-400 focus:outline-none transition-colors duration-normal" 
                    value={accountInfo.email}
                    onChange={handleAccountInfoChange}
                  />
                </div>
                <div>
                  <label className="block text-neutral-700 dark:text-neutral-600 mb-2">Phone Number</label>
                  <input 
                    type="tel" 
                    name="phone"
                    className="w-full border border-neutral-300 dark:border-neutral-300 rounded-lg p-2 bg-transparent text-neutral-800 dark:text-neutral-700 focus:border-primary-800 dark:focus:border-primary-400 focus:outline-none transition-colors duration-normal" 
                    value={accountInfo.phone}
                    onChange={handleAccountInfoChange}
                  />
                </div>
                <div>
                  <label className="block text-neutral-700 dark:text-neutral-600 mb-2">Language</label>
                  <select 
                    name="language"
                    className="w-full border border-neutral-300 dark:border-neutral-300 rounded-lg p-2 bg-transparent text-neutral-800 dark:text-neutral-700 focus:border-primary-800 dark:focus:border-primary-400 focus:outline-none transition-colors duration-normal"
                    value={accountInfo.language}
                    onChange={handleAccountInfoChange}
                  >
                    <option>English</option>
                    <option>Yoruba</option>
                    <option>Igbo</option>
                    <option>Hausa</option>
                  </select>
                </div>
              </div>
              
              <div className="mt-6 flex justify-end">
                <button 
                  type="submit"
                  className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg transition-colors duration-normal"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
          
          <div>
            <h3 className="text-lg font-medium mb-4 text-neutral-700 dark:text-neutral-600">Event Settings</h3>
            <form onSubmit={handleSaveEventSettings} className="border border-neutral-200 dark:border-neutral-300 rounded-lg p-6">
              <div className="flex flex-col sm:flex-row sm:items-center mb-6 gap-4">
                <div className="w-16 h-16 bg-neutral-200 dark:bg-neutral-300 rounded-lg flex items-center justify-center text-lg font-bold text-neutral-600 dark:text-neutral-700 flex-shrink-0">
                  LOGO
                </div>
                <div className="sm:ml-4">
                  <h4 className="font-bold text-neutral-800 dark:text-neutral-700">Owambe Pro Events</h4>
                  <p className="text-neutral-600 dark:text-neutral-500">Premium Event Management</p>
                </div>
                <button 
                  type="button" 
                  className="sm:ml-auto px-4 py-2 border border-neutral-300 dark:border-neutral-300 rounded-lg text-neutral-700 dark:text-neutral-600 hover:bg-neutral-100 dark:hover:bg-neutral-200 transition-colors duration-normal"
                >
                  Change Logo
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-neutral-700 dark:text-neutral-600 mb-2">Default Event Type</label>
                  <select 
                    name="eventType"
                    className="w-full border border-neutral-300 dark:border-neutral-300 rounded-lg p-2 bg-transparent text-neutral-800 dark:text-neutral-700 focus:border-primary-800 dark:focus:border-primary-400 focus:outline-none transition-colors duration-normal"
                    value={eventSettings.eventType}
                    onChange={handleEventSettingsChange}
                  >
                    <option>Wedding</option>
                    <option>Corporate Event</option>
                    <option>Birthday</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-neutral-700 dark:text-neutral-600 mb-2">Default Time Zone</label>
                  <select 
                    name="timeZone"
                    className="w-full border border-neutral-300 dark:border-neutral-300 rounded-lg p-2 bg-transparent text-neutral-800 dark:text-neutral-700 focus:border-primary-800 dark:focus:border-primary-400 focus:outline-none transition-colors duration-normal"
                    value={eventSettings.timeZone}
                    onChange={handleEventSettingsChange}
                  >
                    <option>Africa/Lagos (GMT+1)</option>
                    <option>Africa/Accra (GMT+0)</option>
                    <option>Europe/London (GMT+0)</option>
                    <option>America/New_York (GMT-5)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-neutral-700 dark:text-neutral-600 mb-2">Default Currency</label>
                  <select 
                    name="currency"
                    className="w-full border border-neutral-300 dark:border-neutral-300 rounded-lg p-2 bg-transparent text-neutral-800 dark:text-neutral-700 focus:border-primary-800 dark:focus:border-primary-400 focus:outline-none transition-colors duration-normal"
                    value={eventSettings.currency}
                    onChange={handleEventSettingsChange}
                  >
                    <option>Nigerian Naira (₦)</option>
                    <option>US Dollar ($)</option>
                    <option>Euro (€)</option>
                    <option>British Pound (£)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-neutral-700 dark:text-neutral-600 mb-2">Email Notifications</label>
                  <div className="flex flex-wrap items-center space-x-4 mt-2">
                    <label className="flex items-center">
                      <input 
                        type="checkbox" 
                        className="mr-2 accent-primary-600 w-4 h-4" 
                        name="guestRsvps"
                        checked={notifications.guestRsvps} 
                        onChange={handleNotificationChange}
                      />
                      <span className="text-neutral-700 dark:text-neutral-600">Guest RSVPs</span>
                    </label>
                    <label className="flex items-center">
                      <input 
                        type="checkbox" 
                        className="mr-2 accent-primary-600 w-4 h-4" 
                        name="checkIns"
                        checked={notifications.checkIns} 
                        onChange={handleNotificationChange}
                      />
                      <span className="text-neutral-700 dark:text-neutral-600">Check-ins</span>
                    </label>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 flex justify-end">
                <button 
                  type="submit"
                  className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg transition-colors duration-normal"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    );
  };
  
  export default EventSettings;