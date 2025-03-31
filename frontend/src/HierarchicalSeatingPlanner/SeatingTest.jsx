import { useEffect } from "react";
import createHierarchicalSeatingPlan from "./index.js";
import { guestsData, attireCategories, tableTypes, config } from "../../../seed.js";
// import { guestsData, attireCategories, tableTypes, config } from "./paste-7.txt";

const SeatingTest = () => {
  useEffect(() => {
    const runTest = async () => {
      try {
        console.log("Starting test...");
        console.log(`Processing ${guestsData.length} guests`);
        console.log(`Using ${attireCategories.length} attire categories`);
        console.log(`Using ${tableTypes.length} table types`);

        const result = createHierarchicalSeatingPlan(guestsData, attireCategories, tableTypes, config);

        console.log("\nSeating Plan Summary:");
        console.log("--------------------------");
        console.log(`Total tables: ${result.seatingPlan.tables.length}`);
        console.log(`Total guests processed: ${result.allGuests.length}`);
        console.log(`Assigned guests: ${result.stats.guestStats.totalAssigned}`);
        console.log(`Unassigned guests: ${result.stats.guestStats.totalUnassigned}`);
        console.log(`Table utilization: ${result.stats.tableStats.utilizationPercentage}%`);
        console.log(`Family integrity: ${result.stats.familyIntegrity.integrityPercentage}%`);

        console.log("\nTables:");
        console.log("--------------------------");
        result.seatingPlan.tables.forEach((table) => {
          console.log(`${table.name} (${table.type}): ${table.guests ? table.guests.length : 0}/${table.capacity} guests`);
        });

        console.log("\nTest completed successfully!");
      } catch (error) {
        console.error("Test failed with error:", error);
      }
    };

    runTest();
  }, []); // Empty dependency array ensures it only runs once when the component mounts

  return <div>Check the console for the test output.</div>;
};

export default SeatingTest;
