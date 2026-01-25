export const generateMockData = () => {
    const rooms = ["OR-1", "OR-2", "OR-3", "OR-4", "OR-5"];
    const procedures = [
      "Cardiac Surgery",
      "Orthopedic",
      "Neurosurgery",
      "General Surgery",
      "Vascular",
    ];
  
    return Array.from({ length: 50 }, (_, i) => {
      const totalEntries = Math.floor(Math.random() * 30) + 10;
      const compliantEntries = Math.floor(Math.random() * 25) + 5;
  
      return {
        id: i + 1,
        room: rooms[Math.floor(Math.random() * rooms.length)],
        procedure: procedures[Math.floor(Math.random() * procedures.length)],
        date: new Date(2026, 0, Math.floor(Math.random() * 24) + 1),
        totalEntries,
        compliantEntries,
        nonCompliantEntries: totalEntries - compliantEntries,
        complianceRate: ((compliantEntries / totalEntries) * 100).toFixed(1),
        duration: Math.floor(Math.random() * 180) + 60,
        status: Math.random() > 0.3 ? "completed" : "in-progress",
      };
    });
  };
  