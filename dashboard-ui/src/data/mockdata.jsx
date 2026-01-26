export const generateMockData = () => {
    const rooms = ["OR-1", "OR-2", "OR-3", "OR-4", "OR-5"];
    const procedures = [
      "Cardiac Surgery",
      "Orthopedic",
      "Neurosurgery",
      "General Surgery",
      "Vascular",
    ];
  
    const generateEntryLog = () => {
      const roles = [
        "Surgeon",
        "Nurse",
        "Anesthesiologist",
        "Scrub Tech",
        "Circulating Nurse",
      ];
  
      const count = Math.floor(Math.random() * 5) + 3;
  
      return Array.from({ length: count }, (_, i) => ({
        role: roles[Math.floor(Math.random() * roles.length)],
        time: `${9 + i}:${Math.floor(Math.random() * 60)
          .toString()
          .padStart(2, "0")} AM`,
        compliant: Math.random() > 0.25,
      }));
    };
  
    return Array.from({ length: 50 }, (_, i) => {
      const entryLog = generateEntryLog();
  
      const totalEntries = entryLog.length;
      const compliantEntries = entryLog.filter(e => e.compliant).length;
      const nonCompliantEntries = totalEntries - compliantEntries;
  
      return {
        id: i + 1,
        room: rooms[Math.floor(Math.random() * rooms.length)],
        procedure: procedures[Math.floor(Math.random() * procedures.length)],
        date: new Date(2026, 0, Math.floor(Math.random() * 28) + 1),
  
        totalEntries,
        compliantEntries,
        nonCompliantEntries,
  
        complianceRate: totalEntries
          ? ((compliantEntries / totalEntries) * 100).toFixed(1)
          : "0.0",
  
        duration: Math.floor(Math.random() * 180) + 60,
        status: Math.random() > 0.3 ? "completed" : "in-progress",
  
        // 🔥 THIS IS THE KEY ADDITION
        entryLog,
      };
    });
  };
  