// src/services/contentApi.js
/**
 * API services for managing wedding invitation content
 * 
 * In a real application, these functions would make actual API calls to a backend.
 * This is a mocked version for demonstration purposes.
 */

// Mock in-memory storage (would be a database in real app)
let invitationContent = {
    background: {
      images: [
        "/assets/blake-carpenter-ujEVPnfBDTY-unsplash.jpg",
        "/assets/toa-heftiba-wyHS87kKh5o-unsplash.jpg",
        "/assets/bave-pictures-n7U66eO_BTI-unsplash.jpg",
      ],
      lastUpdated: "2023-10-15T08:30:00Z",
      updatedBy: "host1"
    },
    story: {
      title: "Our Story",
      paragraphs: [
        "Deborah and 'Damilare's journey began three years ago when they met at a mutual friend's birthday celebration. What started as a casual conversation blossomed into a beautiful relationship built on love, trust, and shared values.",
        "After two wonderful years together, 'Damilare proposed during a surprise getaway to Zanzibar. Now, they invite you to join them as they begin their forever journey together."
      ],
      lastUpdated: "2023-10-20T14:15:00Z",
      updatedBy: "host1"
    },
    eventInfo: {
      title: "Event Information",
      date: "2025-04-26",
      ceremonyTime: "14:00",
      eventType: "Traditional Ceremony",
      lastUpdated: "2023-10-12T11:20:00Z",
      updatedBy: "host1"
    },
    venues: [
      {
        id: "ceremony",
        venueName: "St. Paul's Cathedral",
        venueAddress: "123 Church Road, Lagos",
        eventType: "Ceremony",
        eventTime: "2:00 PM",
        iconType: "church"
      },
      {
        id: "reception",
        venueName: "Radisson Blu Hotel",
        venueAddress: "Victoria Island, Lagos",
        eventType: "Reception",
        eventTime: "4:00 PM",
        iconType: "reception"
      }
    ],
    attire: {
      title: "Aso-ebi & Formal Wear",
      description: "We've selected beautiful fabrics for our celebration. Choose from traditional Aso-ebi options for both the bride's and groom's sides, or select formal suits for men.",
      orderByDate: "2025-04-01",
      fabricOptions: [
        { id: "bride-women", color: "bg-purple-800", label1: "Bride's Side", label2: "Women" },
        { id: "bride-men", color: "bg-blue-900", label1: "Bride's Side", label2: "Men" },
        { id: "groom-women", color: "bg-yellow-700", label1: "Groom's Side", label2: "Women" },
        { id: "groom-men", color: "bg-green-800", label1: "Groom's Side", label2: "Men" },
        { id: "formal", color: "bg-gray-900", label1: "Formal", label2: "Men's Suits" }
      ],
      lastUpdated: "2023-10-18T09:45:00Z",
      updatedBy: "host1"
    }
  };
  
  // Simulate network delay
  const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));
  
  /**
   * Get content for a specific section
   * @param {string} sectionId - ID of the section to retrieve
   * @returns {Promise<Object>} - Section content
   */
  export const getSectionContent = async (sectionId) => {
    await delay(300); // Simulate API delay
    
    const content = invitationContent[sectionId];
    if (!content) {
      throw new Error(`Content for section "${sectionId}" not found`);
    }
    
    return content;
  };
  
  /**
   * Get all invitation content
   * @returns {Promise<Object>} - All invitation content
   */
  export const getAllContent = async () => {
    await delay(500); // Simulate API delay
    
    return { ...invitationContent };
  };
  
  /**
   * Update a section's content
   * @param {string} sectionId - ID of the section to update
   * @param {Object} content - New content for the section
   * @param {string} userId - ID of the user making the update
   * @returns {Promise<Object>} - Updated section content
   */
  export const updateSectionContent = async (sectionId, content, userId) => {
    await delay(400); // Simulate API delay
    
    // Check if section exists
    if (!invitationContent[sectionId]) {
      throw new Error(`Section "${sectionId}" not found`);
    }
    
    // Prepare update with metadata
    const updatedContent = {
      ...content,
      lastUpdated: new Date().toISOString(),
      updatedBy: userId
    };
    
    // Update content
    invitationContent[sectionId] = updatedContent;
    
    return updatedContent;
  };
  
  /**
   * Get edit history for a section
   * @param {string} sectionId - ID of the section
   * @returns {Promise<Array>} - Edit history entries
   */
  export const getSectionEditHistory = async (sectionId) => {
    await delay(300);
    
    // In a real app, this would fetch from a database
    // For demo, return mock data
    return [
      { 
        id: "edit1", 
        sectionId, 
        timestamp: "2023-10-10T09:30:00Z",
        editor: "host1",
        editorName: "Main Host"
      },
      { 
        id: "edit2", 
        sectionId, 
        timestamp: "2023-10-15T14:45:00Z",
        editor: "user123",
        editorName: "Venue Coordinator"
      }
    ];
  };
  
  /**
   * Track an edit to a section
   * @param {string} sectionId - ID of the section being edited
   * @param {string} userId - ID of the user making the edit
   * @param {string} userName - Name of the user making the edit
   * @returns {Promise<Object>} - Created edit history entry
   */
  export const trackEdit = async (sectionId, userId, userName) => {
    await delay(200);
    
    // In a real app, this would add to a database
    const editEntry = {
      id: `edit_${Date.now()}`,
      sectionId,
      timestamp: new Date().toISOString(),
      editor: userId,
      editorName: userName
    };
    
    return editEntry;
  };