import { NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="w-64 bg-gray-800 text-white min-h-screen p-4">
      <h2 className="text-2xl font-bold mb-6">Asset Manager</h2>
      <ul className="space-y-4">
        <li><NavLink to="/" className={({isActive}) => isActive ? 'text-blue-400' : ''}>Dashboard</NavLink></li>
        <li><NavLink to="/assets" className={({isActive}) => isActive ? 'text-blue-400' : ''}>Assets</NavLink></li>
        <li><NavLink to="/add-asset" className={({isActive}) => isActive ? 'text-blue-400' : ''}>Add Asset</NavLink></li>
      </ul>
    </div>
  );
};

export default Sidebar;
