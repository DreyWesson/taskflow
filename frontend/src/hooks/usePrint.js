import { useEffect, useState } from "react";
import { createSeatingPlan } from "../../../seating-algorithm";

// const usePrint = (guestsData, attireCategories, tableTypes, config) => {
//   const [seatingPlan, setSeatingPlan] = useState(null);

//   useEffect(() => {
//     if (!guestsData || !attireCategories || !tableTypes || !config) return;
    
//     const plan = createSeatingPlan(guestsData, attireCategories, tableTypes, config);
//     setSeatingPlan(plan);
    
//     // Log the results
//     console.log("=== Wedding Seating Plan ===");
//     console.log(`Total tables: ${plan.stats.totalTables}`);
//     console.log(`Total guests: ${plan.stats.totalGuests}`);
//     console.log(`Average table size: ${plan.stats.averageTableSize.toFixed(1)} guests`);
    
//     console.log("\nTables by type:");
//     Object.entries(plan.stats.tablesByType).forEach(([type, count]) => {
//       console.log(`- ${type}: ${count} tables`);
//     });
    
//     console.log("\n=== Table Assignments ===");
//     plan.seatingPlan.tables.forEach((table) => {
//       console.log(`\nTable: ${table.id} (${table.type})`);
//       console.log(`Capacity: ${table.guests.length}/${table.capacity}`);
      
//       if (table.guests.length > 0) {
//         console.log("Guests:");
//         table.guests.forEach((guestId) => {
//           const guest =
//             plan.guests.find((g) => g.id === guestId) ||
//             plan.guests.flatMap((g) => g.additionalGuests).find((g) => g.id === guestId);
          
//           if (guest) {
//             console.log(`- ${guest.name} (${guest.relationshipToCouple || "Guest"})`);
//           } else {
//             console.log(`- Unknown guest: ${guestId}`);
//           }
//         });
//       } else {
//         console.log("No guests assigned");
//       }
//     });
    
//     if (plan.seatingPlan.unassignedGroups && plan.seatingPlan.unassignedGroups.length > 0) {
//       console.log("\n=== Unassigned Groups ===");
//       plan.seatingPlan.unassignedGroups.forEach((groupId) => {
//         console.log(`- Group ${groupId} could not be assigned`);
//       });
//     }
    
//     console.log("\n=== Visual Seating Chart ===");
//     console.log("(ASCII representation of tables with guest names would go here)");
//   }, [guestsData, attireCategories, tableTypes, config]);

//   return seatingPlan;
// };

// export default usePrint;




const usePrint = (guestsData, attireCategories, tableTypes, config) => {
  const [seatingPlan, setSeatingPlan] = useState(null);

  useEffect(() => {
    console.log("Generating seating plan...");
    const generatedSeatingPlan = createSeatingPlan(guestsData, attireCategories, tableTypes, config);
    
    setSeatingPlan(generatedSeatingPlan);
    console.log("=== Wedding Seating Plan ===");
    console.log(`Total tables: ${generatedSeatingPlan.stats.totalTables}`);
    console.log(`Total guests: ${generatedSeatingPlan.stats.totalGuests}`);
    console.log(`Average table size: ${generatedSeatingPlan.stats.averageTableSize.toFixed(1)} guests`);
    
    console.log("\nTables by type:");
    Object.entries(generatedSeatingPlan.stats.tablesByType).forEach(([type, count]) => {
      console.log(`- ${type}: ${count} tables`);
    });

    // Calculate total guests including plus-ones
    const totalGuestCount = generatedSeatingPlan.allGuests.length;
    console.log(`\nTotal guest count (including all +1's): ${totalGuestCount}`);

    // Display detailed table assignments
    console.log("\n=== Table Assignments ===");
    generatedSeatingPlan.seatingPlan.tables.forEach((table) => {
      console.log(`\nTable: ${table.id} (${table.type})`);
      console.log(`Capacity: ${table.guests.length}/${table.capacity}`);

      if (table.guests.length > 0) {
        console.log("Guests:");
        table.guests.forEach((guestId) => {
          const primaryGuest = generatedSeatingPlan.guests.find((g) => g.id === guestId);
          if (primaryGuest) {
            console.log(`- ${primaryGuest.name} (${primaryGuest.relationshipToCouple || "Guest"})`);
          } else {
            const additionalGuest = generatedSeatingPlan.allGuests.find(
              (g) => g.id === guestId && g.isPlusOne
            );
            if (additionalGuest) {
              console.log(`- ${additionalGuest.name} (${additionalGuest.relationship || "Guest"})`);
            } else {
              console.log(`- Unknown guest: ${guestId}`);
            }
          }
        });
      } else {
        console.log("No guests assigned");
      }
    });

    // Display unassigned groups
    if (generatedSeatingPlan.seatingPlan.unassignedGroups?.length > 0) {
      console.log("\n=== Unassigned Groups ===");
      generatedSeatingPlan.seatingPlan.unassignedGroups.forEach((groupId) => {
        console.log(`- Group ${groupId} could not be assigned`);
      });
    }

    // Analyze table compositions
    const analyzeTableComposition = () => {
      console.log("\n=== Table Composition Analysis ===");
      generatedSeatingPlan.seatingPlan.tables.forEach((table) => {
        const sideCount = { Bride: 0, Groom: 0, Both: 0, General: 0, Unknown: 0 };
        const relationshipCount = {};

        table.guests.forEach((guestId) => {
          const guest = generatedSeatingPlan.allGuests.find((g) => g.id === guestId);

          if (guest) {
            if (guest.side) {
              sideCount[guest.side] = (sideCount[guest.side] || 0) + 1;
            } else {
              sideCount.Unknown++;
            }

            const relationship = guest.relationshipToCouple || "Guest";
            relationshipCount[relationship] = (relationshipCount[relationship] || 0) + 1;
          }
        });

        console.log(`\nTable: ${table.id} (${table.type})`);
        console.log("Side distribution:");
        Object.entries(sideCount).forEach(([side, count]) => {
          if (count > 0) console.log(`- ${side}: ${count} guests`);
        });

        console.log("Relationship distribution:");
        Object.entries(relationshipCount).forEach(([relationship, count]) => {
          if (count > 0) console.log(`- ${relationship}: ${count} guests`);
        });
      });
    };

    analyzeTableComposition();
  }, [guestsData, attireCategories, tableTypes, config]);

  return seatingPlan;
};

export default usePrint;
