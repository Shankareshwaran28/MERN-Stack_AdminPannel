import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Tag,
  FolderTree,
  Package,
  X,
  ShoppingCart,
} from 'lucide-react';

const navItems = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/categories', label: 'Categories', icon: Tag },
  { to: '/subcategories', label: 'Subcategories', icon: FolderTree },
  { to: '/products', label: 'Products', icon: Package },
];

export default function Sidebar({ isOpen, setIsOpen }) {
  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-20 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-white border-r border-gray-200 z-30 transform transition-transform duration-300
        ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 bg-black text-white rounded-lg flex items-center justify-center">
              <ShoppingCart size={18} />
            </div>
            <span className="text-lg font-semibold text-gray-800">
              AdminPanel
            </span>
          </div>

          <button
            onClick={() => setIsOpen(false)}
            className="lg:hidden text-gray-500 hover:text-black"
          >
            <X size={20} />
          </button>
        </div>

        {/* Nav */}
        <nav className="p-3 space-y-1">
          <p className="text-xs text-gray-400 uppercase px-3 mb-2">
            Menu
          </p>

          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all
                ${
                  isActive
                    ? 'bg-black text-white'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-black'
                }`
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Bottom */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-black text-white flex items-center justify-center font-semibold">
              A
            </div>
            <div>
              <p className="text-sm font-medium text-gray-800">
                Admin User
              </p>
              <p className="text-xs text-gray-500">
                admin@example.com
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
