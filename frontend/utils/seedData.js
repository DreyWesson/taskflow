const eventSeedData = [
  {
    id: "day1",
    date: "Friday, April 25, 2025",
    dateShort: "APR 25",
    description: "Pre-Wedding Events",
    venues: [
      {
        id: "dinner",
        venueName: "Beachfront Restaurant",
        venueAddress: "Ocean Drive, Victoria Island, Lagos",
        eventType: "Welcome Dinner",
        eventTime: "7:00 PM",
        iconType: "dinner",
        date: "2025-04-25",
      },
    ],
  },
  {
    id: "day2",
    date: "Saturday, April 26, 2025",
    dateShort: "APR 26",
    description: "Wedding Day",
    venues: [
      {
        id: "ceremony",
        venueName: "St. Paul's Cathedral",
        venueAddress: "123 Church Road, Lagos",
        eventType: "Ceremony",
        eventTime: "2:00 PM",
        iconType: "church",
        date: "2025-04-26",
      },
      {
        id: "reception",
        venueName: "Radisson Blu Hotel",
        venueAddress: "Victoria Island, Lagos",
        eventType: "Reception",
        eventTime: "4:00 PM",
        iconType: "reception",
        date: "2025-04-26",
      },
    ],
  },
  {
    id: "day3",
    date: "Sunday, April 27, 2025",
    dateShort: "APR 27",
    description: "Post-Wedding Brunch",
    venues: [
      {
        id: "brunch",
        venueName: "Beachside Restaurant",
        venueAddress: "Lagos Marina",
        eventType: "Farewell Brunch",
        eventTime: "11:00 AM",
        iconType: "brunch",
        date: "2025-04-27",
      },
    ],
  },
];

export { eventSeedData };
