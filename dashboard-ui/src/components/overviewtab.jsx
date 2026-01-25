const OverviewTab = ({ stats, roomStats }) => {
    return (
      <div className="space-y-8">
        <div>
          <h3 className="text-xl font-bold mb-4">Room Performance</h3>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {roomStats.map((room) => (
              <div
                key={room.room}
                className="bg-white border-2 rounded-xl p-4"
              >
                <p className="font-bold">{room.room}</p>
                <p
                  className={`text-2xl font-black ${
                    room.compliance >= 85
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {room.compliance}%
                </p>
                <p className="text-xs text-gray-500">
                  {room.cases} cases · {room.entries} entries
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };
  
  export default OverviewTab;
  