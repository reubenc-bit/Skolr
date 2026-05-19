import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useLocation, Link } from 'wouter';
import { supabase } from '@/lib/supabase';
import { 
  LogOut, 
  Home, 
  Users, 
  Calendar, 
  MessageSquare, 
  FileText, 
  CheckSquare, 
  Megaphone,
  BookOpen,
  GraduationCap,
  UserRound,
  CalendarDays,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface PortalLayoutProps {
  children: React.ReactNode;
  role: 'parent' | 'teacher' | 'student' | 'admin';
}

const getRoleConfig = (role: string) => {
  switch (role) {
    case 'parent':
      return {
        color: 'bg-purple-600',
        textColor: 'text-purple-600',
        hoverColor: 'hover:bg-purple-50 hover:text-purple-700',
        activeColor: 'bg-purple-100 text-purple-700',
        links: [
          { name: 'Dashboard', path: '/parent', icon: Home },
          { name: 'Schedule', path: '/parent/schedule', icon: Calendar },
          { name: 'Approvals', path: '/parent/approvals', icon: CheckSquare },
          { name: 'Messages', path: '/parent/messages', icon: MessageSquare },
          { name: 'Reports', path: '/parent/reports', icon: FileText },
        ]
      };
    case 'teacher':
      return {
        color: 'bg-emerald-600',
        textColor: 'text-emerald-600',
        hoverColor: 'hover:bg-emerald-50 hover:text-emerald-700',
        activeColor: 'bg-emerald-100 text-emerald-700',
        links: [
          { name: 'Dashboard', path: '/teacher', icon: Home },
          { name: 'My Classes', path: '/teacher/classes', icon: Users },
          { name: 'Messages', path: '/teacher/messages', icon: MessageSquare },
          { name: 'Approvals', path: '/teacher/approvals', icon: CheckSquare },
          { name: 'Announcements', path: '/teacher/announcements', icon: Megaphone },
        ]
      };
    case 'student':
      return {
        color: 'bg-orange-500',
        textColor: 'text-orange-500',
        hoverColor: 'hover:bg-orange-50 hover:text-orange-600',
        activeColor: 'bg-orange-100 text-orange-600',
        links: [
          { name: 'Dashboard', path: '/student', icon: Home },
          { name: 'Timetable', path: '/student/timetable', icon: Calendar },
          { name: 'Reports', path: '/student/reports', icon: FileText },
          { name: 'Announcements', path: '/student/announcements', icon: Megaphone },
        ]
      };
    case 'admin':
      return {
        color: 'bg-blue-600',
        textColor: 'text-blue-600',
        hoverColor: 'hover:bg-blue-50 hover:text-blue-700',
        activeColor: 'bg-blue-100 text-blue-700',
        links: [
          { name: 'Dashboard',     path: '/admin',               icon: Home },
          { name: 'Users',         path: '/admin/users',         icon: Users },
          { name: 'Teachers',      path: '/admin/teachers',      icon: UserRound },
          { name: 'Students',      path: '/admin/students',      icon: GraduationCap },
          { name: 'Classes',       path: '/admin/classes',       icon: BookOpen },
          { name: 'Timetable',     path: '/admin/timetable',     icon: Calendar },
          { name: 'Calendar',      path: '/admin/calendar',      icon: CalendarDays },
          { name: 'Events',        path: '/admin/events',        icon: Megaphone },
          { name: 'Approvals',     path: '/admin/approvals',     icon: CheckSquare },
          { name: 'Reports',       path: '/admin/reports',       icon: FileText },
          { name: 'Announcements', path: '/admin/announcements', icon: Megaphone },
        ]
      };
    default:
      return { color: 'bg-gray-800', textColor: 'text-gray-800', hoverColor: '', activeColor: '', links: [] };
  }
};

export const PortalLayout: React.FC<PortalLayoutProps> = ({ children, role }) => {
  const [location, setLocation] = useLocation();
  const { user, profile } = useAuth();
  
  const config = getRoleConfig(role);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setLocation('/login');
  };

  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className={`h-16 flex items-center px-6 border-b border-gray-200 ${config.textColor}`}>
          <span className="text-2xl font-bold tracking-tight">Skolr</span>
          <span className="ml-2 text-sm font-medium uppercase tracking-wider opacity-70">
            {role}
          </span>
        </div>
        
        <nav className="flex-1 py-4 px-3 space-y-1">
          {config.links.map((link) => {
            const Icon = link.icon;
            const isActive = location === link.path || location.startsWith(`${link.path}/`);
            return (
              <Link 
                key={link.name} 
                href={link.path}
                className={`flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  isActive ? config.activeColor : `text-gray-700 ${config.hoverColor}`
                }`}
                data-testid={`link-${link.name.toLowerCase()}`}
              >
                <Icon className="mr-3 h-5 w-5 flex-shrink-0" />
                {link.name}
              </Link>
            );
          })}
        </nav>
        
        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center mb-4">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-medium ${config.color}`}>
              {user?.email?.charAt(0).toUpperCase() || 'U'}
            </div>
            <div className="ml-3 overflow-hidden">
              <p className="text-sm font-medium text-gray-900 truncate">
                {user?.email}
              </p>
              <p className="text-xs text-gray-500 truncate">
                {role.charAt(0).toUpperCase() + role.slice(1)}
              </p>
            </div>
          </div>
          <Button 
            variant="outline" 
            className="w-full justify-start text-gray-600" 
            onClick={handleLogout}
            data-testid="button-logout"
          >
            <LogOut className="mr-2 h-4 w-4" />
            Log out
          </Button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <div className="flex-1 overflow-y-auto p-8">
          {children}
        </div>
      </main>
    </div>
  );
};
