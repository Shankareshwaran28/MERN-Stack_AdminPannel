import { Menu, Bell, ChevronDown, User, LogOut } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Navbar({ setIsOpen }) {

  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleProfile = () => {
    navigate('/profile');
    setOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between sticky top-0 z-20">

      <div className="flex items-center gap-4">
        <button
          onClick={() => setIsOpen(prev => !prev)}
          className="lg:hidden text-gray-600"
        >
          <Menu size={22} />
        </button>

        <h1 className="text-lg font-semibold text-gray-800 hidden sm:block">
          Admin Panel
        </h1>
      </div>

      <div className="flex items-center gap-4">

        <button className="relative p-2 hover:bg-gray-100 rounded-lg">
          <Bell size={20} />
        </button>

        <div className="relative" ref={dropdownRef}>

          <button
            onClick={() => setOpen(!open)}
            className="flex items-center gap-2"
          >
            <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold">
              A
            </div>
            <ChevronDown size={16} />
          </button>

          {open && (
            <div className="absolute right-0 mt-3 w-44 bg-white border rounded-lg shadow-lg">

              <button
                onClick={handleProfile}
                className="w-full flex items-center gap-2 px-4 py-3 hover:bg-gray-100"
              >
                <User size={16} />
                View Profile
              </button>

              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-2 px-4 py-3 text-red-600 hover:bg-red-50"
              >
                <LogOut size={16} />
                Logout
              </button>

            </div>
          )}

        </div>

      </div>

    </header>
  );
}
