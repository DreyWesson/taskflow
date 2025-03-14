import React, { useState, useEffect } from 'react';

const EventChecklist = () => {
  const [isDesktop, setIsDesktop] = useState(false);
  const [activeTab, setActiveTab] = useState('tasks');
  const [searchTerm, setSearchTerm] = useState('');
  
  // Event information (same as previous pages)
  const eventName = "Deborah & 'Damilare";
  const eventType = "Traditional Ceremony";
  const venue = "St. Paul's Cathedral";
  const eventDate = "March 25, 2025";
  const isOfflineMode = true;
  
  // Detect device type
  useEffect(() => {
    const checkDeviceType = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    
    checkDeviceType();
    window.addEventListener('resize', checkDeviceType);
    return () => window.removeEventListener('resize', checkDeviceType);
  }, []);
  
  // Sample checklist data
  const tasks = [
    { id: 1, title: "Send formal invitations", dueDate: "Dec 15, 2024", status: "completed", category: "Planning" },
    { id: 2, title: "Confirm menu with caterer", dueDate: "Jan 10, 2025", status: "completed", category: "Vendors" },
    { id: 3, title: "Book photographer", dueDate: "Dec 5, 2024", status: "completed", category: "Vendors" },
    { id: 4, title: "Order wedding cake", dueDate: "Feb 1, 2025", status: "pending", category: "Food" },
    { id: 5, title: "Final dress fitting", dueDate: "Mar 1, 2025", status: "pending", category: "Attire" },
    { id: 6, title: "Arrange transportation", dueDate: "Feb 15, 2025", status: "in-progress", category: "Logistics" },
    { id: 7, title: "Create seating chart", dueDate: "Mar 10, 2025", status: "not-started", category: "Planning" },
    { id: 8, title: "Schedule hair and makeup", dueDate: "Jan 30, 2025", status: "completed", category: "Attire" },
    { id: 9, title: "Pick up wedding rings", dueDate: "Mar 15, 2025", status: "not-started", category: "Essentials" },
  ];
  
  const payments = [
    { id: 1, title: "Venue Deposit", amount: 2500, totalAmount: 5000, status: "deposit-paid", dueDate: "Dec 1, 2024", category: "Venue" },
    { id: 2, title: "Catering", amount: 3200, totalAmount: 3200, status: "paid", dueDate: "Jan 15, 2025", category: "Food" },
    { id: 3, title: "Photographer", amount: 1500, totalAmount: 3000, status: "deposit-paid", dueDate: "Feb 15, 2025", category: "Services" },
    { id: 4, title: "Wedding Cake", amount: 0, totalAmount: 600, status: "unpaid", dueDate: "Feb 28, 2025", category: "Food" },
    { id: 5, title: "DJ Services", amount: 800, totalAmount: 800, status: "paid", dueDate: "Jan 30, 2025", category: "Entertainment" },
    { id: 6, title: "Flowers & Decor", amount: 500, totalAmount: 1800, status: "deposit-paid", dueDate: "Mar 1, 2025", category: "Decor" },
    { id: 7, title: "Wedding Attire", amount: 1200, totalAmount: 1200, status: "paid", dueDate: "Dec 15, 2024", category: "Attire" },
  ];
  
  const contacts = [
    { id: 1, name: "Sarah Johnson", role: "Venue Coordinator", phone: "555-123-4567", email: "sarah@venueexample.com", category: "Venue" },
    { id: 2, name: "Michael Chen", role: "Caterer", phone: "555-234-5678", email: "michael@cateringco.com", category: "Food" },
    { id: 3, name: "Emma Rodriguez", role: "Photographer", phone: "555-345-6789", email: "emma@photoart.com", category: "Services" },
    { id: 4, name: "David Williams", role: "DJ", phone: "555-456-7890", email: "david@beatsmusic.com", category: "Entertainment" },
    { id: 5, name: "Lisa Thompson", role: "Florist", phone: "555-567-8901", email: "lisa@bloomflorals.com", category: "Decor" },
    { id: 6, name: "Robert Brown", role: "Baker", phone: "555-678-9012", email: "robert@sweetcakes.com", category: "Food" },
  ];
  
  // Filter data based on search term
  const filteredTasks = tasks.filter(task => 
    task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    task.category.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  const filteredPayments = payments.filter(payment => 
    payment.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    payment.category.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  const filteredContacts = contacts.filter(contact => 
    contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    contact.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
    contact.category.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  // Calculate completion stats
  const taskStats = {
    total: tasks.length,
    completed: tasks.filter(task => task.status === 'completed').length,
    inProgress: tasks.filter(task => task.status === 'in-progress').length,
    notStarted: tasks.filter(task => task.status === 'not-started').length,
    pending: tasks.filter(task => task.status === 'pending').length,
    percentComplete: Math.round((tasks.filter(task => task.status === 'completed').length / tasks.length) * 100)
  };
  
  const paymentStats = {
    totalAmount: payments.reduce((acc, payment) => acc + payment.totalAmount, 0),
    paidAmount: payments.reduce((acc, payment) => acc + payment.amount, 0),
    percentPaid: Math.round((payments.reduce((acc, payment) => acc + payment.amount, 0) / 
                            payments.reduce((acc, payment) => acc + payment.totalAmount, 0)) * 100),
    fullyPaid: payments.filter(payment => payment.status === 'paid').length,
    partiallyPaid: payments.filter(payment => payment.status === 'deposit-paid').length,
    unpaid: payments.filter(payment => payment.status === 'unpaid').length
  };

  // Handle task status toggle
  const handleTaskStatusChange = (taskId) => {
    console.log(`Toggle status for task ${taskId}`);
    // In a real app, you would update task status here
  };

  // Header Component
  const Header = () => (
    <header className="bg-white p-3 shadow-sm">
      <div className="flex items-center">
        <button className="mr-3 p-1">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </button>
        <h1 className="text-lg font-bold text-gray-800">Event Checklist</h1>
      </div>
    </header>
  );

  // Event Info Component
  const EventInfo = () => (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden p-3">
      <div className="flex items-center">
        <div className="w-12 h-12 bg-gray-100 rounded flex items-center justify-center mr-3">
          <span className="text-gray-400 text-xs">LOGO</span>
        </div>
        <div>
          <h2 className="text-base font-bold text-gray-800">{eventName}</h2>
          <p className="text-xs text-gray-600">{eventType}</p>
          <p className="text-xs text-gray-600">{venue} • {eventDate}</p>
        </div>
      </div>
    </div>
  );

  // Progress Summary Component
  const ProgressSummary = () => (
    <div className="bg-white rounded-lg shadow-sm">
      <div className="p-4 border-b border-gray-100">
        <h3 className="text-base font-semibold text-gray-800">Progress Summary</h3>
      </div>
      
      <div className="p-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-gray-600">Tasks Complete</span>
          <span className="text-sm font-medium">{taskStats.percentComplete}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2.5">
          <div 
            className="bg-green-500 h-2.5 rounded-full" 
            style={{ width: `${taskStats.percentComplete}%` }}
          ></div>
        </div>
        
        <div className="grid grid-cols-2 gap-4 mt-4">
          <div>
            <p className="text-xs text-gray-500">Completed</p>
            <p className="text-lg font-bold text-green-600">{taskStats.completed}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">In Progress</p>
            <p className="text-lg font-bold text-blue-600">{taskStats.inProgress}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Pending</p>
            <p className="text-lg font-bold text-yellow-600">{taskStats.pending}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Not Started</p>
            <p className="text-lg font-bold text-gray-600">{taskStats.notStarted}</p>
          </div>
        </div>
      </div>
      
      <div className="p-4 border-t border-gray-100">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-gray-600">Payments Complete</span>
          <span className="text-sm font-medium">{paymentStats.percentPaid}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2.5">
          <div 
            className="bg-blue-500 h-2.5 rounded-full" 
            style={{ width: `${paymentStats.percentPaid}%` }}
          ></div>
        </div>
        
        <div className="mt-4">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Total Budget</span>
            <span className="text-sm font-medium">${paymentStats.totalAmount.toLocaleString()}</span>
          </div>
          <div className="flex justify-between items-center mt-1">
            <span className="text-sm text-gray-600">Paid to Date</span>
            <span className="text-sm font-medium">${paymentStats.paidAmount.toLocaleString()}</span>
          </div>
          <div className="flex justify-between items-center mt-1">
            <span className="text-sm text-gray-600">Remaining</span>
            <span className="text-sm font-medium">${(paymentStats.totalAmount - paymentStats.paidAmount).toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  );

  // Tab Navigation Component
  const TabNavigation = () => (
    <div className="bg-white rounded-lg shadow-sm mb-4">
      <div className="grid grid-cols-3 border-b border-gray-100">
        <button 
          className={`py-3 text-sm font-medium ${activeTab === 'tasks' ? 'text-red-500 border-b-2 border-red-500' : 'text-gray-500'}`}
          onClick={() => setActiveTab('tasks')}
        >
          Tasks
        </button>
        <button 
          className={`py-3 text-sm font-medium ${activeTab === 'payments' ? 'text-red-500 border-b-2 border-red-500' : 'text-gray-500'}`}
          onClick={() => setActiveTab('payments')}
        >
          Payments
        </button>
        <button 
          className={`py-3 text-sm font-medium ${activeTab === 'contacts' ? 'text-red-500 border-b-2 border-red-500' : 'text-gray-500'}`}
          onClick={() => setActiveTab('contacts')}
        >
          Contacts
        </button>
      </div>
    </div>
  );

  // Search Bar Component
  const SearchBar = () => (
    <div className="relative mb-4">
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
      </div>
      <input
        type="text"
        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
        placeholder={`Search ${activeTab}...`}
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
    </div>
  );

  // Task List Component
  const TaskList = () => (
    <div className="space-y-3">
      {filteredTasks.length === 0 ? (
        <div className="bg-white rounded-lg shadow-sm p-8 text-center">
          <p className="text-gray-500">No tasks match your search</p>
        </div>
      ) : (
        filteredTasks.map(task => (
          <div key={task.id} className="bg-white rounded-lg shadow-sm overflow-hidden">
            <div className="p-4 flex items-center">
              <div className="mr-3">
                <button 
                  className={`w-6 h-6 rounded-full flex items-center justify-center ${
                    task.status === 'completed' 
                      ? 'bg-green-500 text-white' 
                      : task.status === 'in-progress'
                        ? 'bg-blue-100 border-2 border-blue-500'
                        : task.status === 'pending'
                          ? 'bg-yellow-100 border-2 border-yellow-500'
                          : 'bg-gray-100 border-2 border-gray-300'
                  }`}
                  onClick={() => handleTaskStatusChange(task.id)}
                >
                  {task.status === 'completed' && (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  )}
                </button>
              </div>
              
              <div className="flex-1">
                <h4 className={`font-medium ${task.status === 'completed' ? 'text-gray-500 line-through' : 'text-gray-800'}`}>
                  {task.title}
                </h4>
                <div className="flex items-center mt-1">
                  <span className="text-xs text-gray-500 mr-2">Due: {task.dueDate}</span>
                  <span className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full">
                    {task.category}
                  </span>
                </div>
              </div>
              
              <div>
                <button className="p-1 text-gray-400 hover:text-gray-600">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="1"></circle>
                    <circle cx="12" cy="5" r="1"></circle>
                    <circle cx="12" cy="19" r="1"></circle>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );

  // Payment List Component
  const PaymentList = () => (
    <div className="space-y-3">
      {filteredPayments.length === 0 ? (
        <div className="bg-white rounded-lg shadow-sm p-8 text-center">
          <p className="text-gray-500">No payments match your search</p>
        </div>
      ) : (
        filteredPayments.map(payment => (
          <div key={payment.id} className="bg-white rounded-lg shadow-sm overflow-hidden">
            <div className="p-4">
              <div className="flex justify-between">
                <h4 className="font-medium text-gray-800">{payment.title}</h4>
                <span className={`text-xs px-2 py-0.5 rounded-full ${
                  payment.status === 'paid' 
                    ? 'bg-green-100 text-green-800' 
                    : payment.status === 'deposit-paid'
                      ? 'bg-blue-100 text-blue-800'
                      : 'bg-gray-100 text-gray-800'
                }`}>
                  {payment.status === 'paid' 
                    ? 'Paid' 
                    : payment.status === 'deposit-paid'
                      ? 'Deposit Paid'
                      : 'Unpaid'
                  }
                </span>
              </div>
              
              <div className="mt-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Amount Paid</span>
                  <span className="font-medium">${payment.amount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm mt-1">
                  <span className="text-gray-500">Total Amount</span>
                  <span className="font-medium">${payment.totalAmount.toLocaleString()}</span>
                </div>
                
                <div className="mt-2">
                  <div className="w-full bg-gray-200 rounded-full h-1.5">
                    <div 
                      className={`h-1.5 rounded-full ${
                        payment.status === 'paid' 
                          ? 'bg-green-500' 
                          : payment.status === 'deposit-paid'
                            ? 'bg-blue-500'
                            : 'bg-gray-300'
                      }`}
                      style={{ width: `${(payment.amount / payment.totalAmount) * 100}%` }}
                    ></div>
                  </div>
                </div>
                
                <div className="flex items-center mt-3">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-1">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                    <line x1="16" y1="2" x2="16" y2="6"></line>
                    <line x1="8" y1="2" x2="8" y2="6"></line>
                    <line x1="3" y1="10" x2="21" y2="10"></line>
                  </svg>
                  <span className="text-xs text-gray-500">Due: {payment.dueDate}</span>
                  <span className="mx-2 text-gray-300">•</span>
                  <span className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full">
                    {payment.category}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );

  // Contact List Component
  const ContactList = () => (
    <div className="space-y-3">
      {filteredContacts.length === 0 ? (
        <div className="bg-white rounded-lg shadow-sm p-8 text-center">
          <p className="text-gray-500">No contacts match your search</p>
        </div>
      ) : (
        filteredContacts.map(contact => (
          <div key={contact.id} className="bg-white rounded-lg shadow-sm overflow-hidden">
            <div className="p-4">
              <div className="flex items-start">
                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                  <span className="text-gray-500 font-medium">{contact.name.substring(0, 1)}</span>
                </div>
                
                <div className="flex-1">
                  <h4 className="font-medium text-gray-800">{contact.name}</h4>
                  <p className="text-xs text-gray-500">{contact.role}</p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-3">
                    <a href={`tel:${contact.phone}`} className="flex items-center text-sm text-gray-600 hover:text-gray-800">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                      </svg>
                      {contact.phone}
                    </a>
                    
                    <a href={`mailto:${contact.email}`} className="flex items-center text-sm text-gray-600 hover:text-gray-800">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                        <polyline points="22,6 12,13 2,6"></polyline>
                      </svg>
                      {contact.email}
                    </a>
                  </div>
                </div>
                
                <span className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full h-min">
                  {contact.category}
                </span>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );

  // Floating Action Button Component
  const FloatingActionButton = () => (
    <button className="fixed bottom-20 right-4 w-14 h-14 bg-red-500 rounded-full shadow-lg flex items-center justify-center text-white">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="5" x2="12" y2="19"></line>
        <line x1="5" y1="12" x2="19" y2="12"></line>
      </svg>
    </button>
  );

  // Mobile Layout
  const MobileLayout = () => (
    <div className="flex flex-col min-h-screen bg-gray-100">
      <Header />
      
      <div className="p-3 space-y-3 pb-20">
        <EventInfo />
        <TabNavigation />
        <SearchBar />
        
        {activeTab === 'tasks' && <TaskList />}
        {activeTab === 'payments' && <PaymentList />}
        {activeTab === 'contacts' && <ContactList />}
      </div>
      
      <FloatingActionButton />
      
      {/* Offline Mode Status */}
      {isOfflineMode && (
        <div className="bg-green-50 p-2 flex items-center justify-center fixed bottom-0 left-0 right-0">
          <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center mr-2">
            <span className="text-white text-xs">✓</span>
          </div>
          <span className="text-green-600 text-xs">Offline Mode Active</span>
        </div>
      )}
    </div>
  );

  // Desktop Layout
  const DesktopLayout = () => (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar - would contain navigation in a full app */}
      <div className="w-16 bg-white shadow-sm fixed top-0 left-0 bottom-0 flex flex-col items-center py-4">
        <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center mb-6">
          <span className="text-gray-400 text-xs">LOGO</span>
        </div>
        
        <div className="flex-1 flex flex-col items-center space-y-4">
          <button className="w-10 h-10 rounded-lg bg-red-50 flex items-center justify-center text-red-500">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3"></path>
            </svg>
          </button>
          
          <button className="w-10 h-10 rounded-lg flex items-center justify-center text-gray-500">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
              <circle cx="9" cy="7" r="4"></circle>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
            </svg>
          </button>
          
          <button className="w-10 h-10 rounded-lg flex items-center justify-center text-gray-500">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
          </button>
        </div>
      </div>
      
      {/* Main Content */}
      <div className="ml-16 flex-1 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Event Checklist</h1>
              <p className="text-gray-500">{eventName} • {eventDate}</p>
            </div>
            <EventInfo />
          </div>
          
          <div className="grid grid-cols-3 gap-6">
            {/* Left Column - Tasks and Tabs */}
            <div className="col-span-2">
              <TabNavigation />
              <SearchBar />
              
              {activeTab === 'tasks' && <TaskList />}
              {activeTab === 'payments' && <PaymentList />}
              {activeTab === 'contacts' && <ContactList />}
              
              <button className="mt-4 flex items-center text-red-500 font-medium">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-1">
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
                Add New {activeTab.slice(0, -1)}
              </button>
            </div>
            
            {/* Right Column - Progress Summary */}
            <div className="col-span-1">
              <ProgressSummary />
              
              <div className="bg-white rounded-lg shadow-sm mt-6 p-4">
                <h3 className="text-base font-semibold text-gray-800 mb-3">Upcoming Deadlines</h3>
                
                <div className="space-y-3">
                  {tasks
                    .filter(task => task.status !== 'completed')
                    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
                    .slice(0, 3)
                    .map(task => (
                      <div key={task.id} className="flex items-start border-l-4 pl-3" style={{ borderColor: 
                        new Date(task.dueDate) < new Date() ? '#EF4444' : 
                        new Date(task.dueDate) < new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) ? '#F59E0B' : 
                        '#3B82F6' 
                      }}>
                        <div>
                          <h4 className="text-sm font-medium text-gray-800">{task.title}</h4>
                          <p className="text-xs text-gray-500">Due: {task.dueDate}</p>
                        </div>
                      </div>
                    ))
                  }
                </div>
              </div>
              
              <div className="bg-white rounded-lg shadow-sm mt-6 p-4">
                <h3 className="text-base font-semibold text-gray-800 mb-3">Upcoming Payments</h3>
                
                <div className="space-y-3">
                  {payments
                    .filter(payment => payment.status !== 'paid')
                    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
                    .slice(0, 3)
                    .map(payment => (
                      <div key={payment.id} className="border-l-4 pl-3" style={{ borderColor: 
                        new Date(payment.dueDate) < new Date() ? '#EF4444' : 
                        new Date(payment.dueDate) < new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) ? '#F59E0B' : 
                        '#3B82F6' 
                      }}>
                        <h4 className="text-sm font-medium text-gray-800">{payment.title}</h4>
                        <p className="text-xs text-gray-500">Due: {payment.dueDate}</p>
                        <p className="text-xs font-medium mt-1">${(payment.totalAmount - payment.amount).toLocaleString()} remaining</p>
                      </div>
                    ))
                  }
                </div>
              </div>
            </div>
          </div>
          
          {/* Offline Mode Status */}
          {isOfflineMode && (
            <div className="bg-green-50 p-2 flex items-center justify-center mt-6 rounded">
              <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center mr-2">
                <span className="text-white text-xs">✓</span>
              </div>
              <span className="text-green-600 text-xs">Offline Mode Active</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return isDesktop ? <DesktopLayout /> : <MobileLayout />;
};

export default EventChecklist;