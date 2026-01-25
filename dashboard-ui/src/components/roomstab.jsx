const RoomsTab = ({ roomStats }) => {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {roomStats.map((room) => (
          <div key={room.room} className="bg-white p-6 rounded-xl border-2">
            <h3 className="font-bold text-xl">{room.room}</h3>
            <p className="text-3xl font-black">{room.compliance}%</p>
            <p className="text-sm text-gray-500">
              {room.cases} cases · {room.entries} entries
            </p>
          </div>
        ))}
      </div>
    );
  };
  
  export default RoomsTab;
  