import React from 'react';
import { ChevronRight, Home } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Breadcrumbs = ({ items = [] }) => {
  const navigate = useNavigate();

  const defaultItems = [
    { label: 'Home', path: '/', icon: Home }
  ];

  const allItems = [...defaultItems, ...items];

  return (
    <nav className="bg-black border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center space-x-2 text-sm">
          {allItems.map((item, index) => (
            <React.Fragment key={index}>
              <button
                onClick={() => navigate(item.path)}
                className={`flex items-center space-x-1 transition-all font-gotham ${
                  index === allItems.length - 1
                    ? 'text-blue-400 font-semibold cursor-default'
                    : 'text-gray-400 hover:text-white'
                }`}
                disabled={index === allItems.length - 1}
              >
                {item.icon && <item.icon size={16} />}
                <span>{item.label}</span>
              </button>
              
              {index < allItems.length - 1 && (
                <ChevronRight size={16} className="text-gray-600" />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Breadcrumbs;
