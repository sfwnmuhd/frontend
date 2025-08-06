const Navbar = () => {
  return (
    <div className="bg-white border-b p-4 shadow flex justify-between items-center">
      <h1 className="text-xl font-semibold">Asset Management System</h1>
      <div>
        <button className="bg-red-500 text-white px-4 py-1 rounded cursor-pointer">Logout</button>
      </div>
    </div>
  );
};

export default Navbar;
