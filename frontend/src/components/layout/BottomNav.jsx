import { Compass, CalendarDays, Heart, CreditCard, User } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { createPortal } from 'react-dom';

const NAV_ITEMS = [
  { path: '/home',      icon: Compass,      label: 'Discover'   },
  { path: '/events',    icon: CalendarDays, label: 'Events'     },
  // { path: '/favorites', icon: Heart,        label: 'Saved'      },
  { path: '/card',      icon: CreditCard,   label: 'Membership' },
  { path: '/profile',   icon: User,         label: 'Profile'    },
];

export const BottomNav = () => {
  const { pathname } = useLocation();

  return createPortal(
    <div
      className="fixed md:hidden bottom-0 left-0 right-0 z-50"
      style={{ backgroundColor: '#0d0d0d', borderTop: '1px solid rgba(255,255,255,0.08)', paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      <div className="flex">
        {NAV_ITEMS.map(({ path, icon: Icon, label }) => {
          const active = pathname === path;
          return (
            <Link
              key={label}
              to={path}
              className={`flex-1 flex flex-col items-center justify-center py-2 gap-1 transition ${
                active ? 'text-accent-500' : 'text-gray-600 hover:text-gray-400'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-xs font-medium">{label}</span>
            </Link>
          );
        })}
      </div>
    </div>,
    document.body
  );
};
