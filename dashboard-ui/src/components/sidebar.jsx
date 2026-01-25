const Sidebar = () => {
  return (
    <aside className="hidden md:flex w-64 bg-slate-900 text-white p-6 flex-col">
      <h2 className="text-xl font-bold mb-8">OR Monitor</h2>

      <nav className="space-y-4 text-slate-300">
        <p className="hover:text-white cursor-pointer">Overview</p>
        <p className="hover:text-white cursor-pointer">Cases</p>
        <p className="hover:text-white cursor-pointer">Rooms</p>
        <p className="hover:text-white cursor-pointer">Trends</p>
      </nav>
    </aside>
  );
};

export default Sidebar;
