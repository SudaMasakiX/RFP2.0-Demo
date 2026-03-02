import { cn } from '@/lib/utils';
import logoYihao from '@/assets/logo-yihao.png';
import { usePortal } from '@/contexts/PortalContext';
import { NavItem } from '@/types/portal';
import { NavLink as RouterNavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  FolderKanban,
  Brain,
  Bot,
  Link2,
  Users,
  Settings,
  FileText,
  PenTool,
  ShieldCheck,
  Building2,
  Search,
  MapPin,
  BarChart3,
  FileSignature,
  Package,
  Bell,
  ChevronDown,
  CreditCard,
} from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  dashboard: <LayoutDashboard className="w-4 h-4" />,
  projects: <FolderKanban className="w-4 h-4" />,
  brain: <Brain className="w-4 h-4" />,
  robot: <Bot className="w-4 h-4" />,
  supply: <Link2 className="w-4 h-4" />,
  clients: <Users className="w-4 h-4" />,
  settings: <Settings className="w-4 h-4" />,
  quote: <FileText className="w-4 h-4" />,
  sign: <PenTool className="w-4 h-4" />,
  compliance: <ShieldCheck className="w-4 h-4" />,
  building: <Building2 className="w-4 h-4" />,
  search: <Search className="w-4 h-4" />,
  map: <MapPin className="w-4 h-4" />,
  analytics: <BarChart3 className="w-4 h-4" />,
  contract: <FileSignature className="w-4 h-4" />,
  template: <Package className="w-4 h-4" />,
  notification: <Bell className="w-4 h-4" />,
};

// Portal-specific navigation with proper routes
const tmcNavItems: NavItem[] = [
  { id: 'dashboard', label: '运营工作台', icon: 'dashboard', href: '/' },
  { id: 'projects', label: '项目中心', icon: 'projects', href: '/projects', badge: 12 },
  { id: 'suppliers', label: '供应商管理', icon: 'building', href: '/suppliers' },
  { id: 'clients', label: '客户管理', icon: 'clients', href: '/clients' },
  { id: 'outbound', label: '外呼管理', icon: 'notification', href: '/outbound' },
  { id: 'settings', label: '系统设置', icon: 'settings', href: '/settings' },
];

const hotelNavItems: NavItem[] = [
  { id: 'dashboard', label: '商机中心', icon: 'dashboard', href: '/' },
  { id: 'onboarding', label: '入驻管理', icon: 'building', href: '/onboarding-setup' },
  { id: 'quote', label: '报价管理', icon: 'quote', href: '/bidding', badge: 5 },
  { id: 'group-rfp', label: '集团报价管理', icon: 'clients', href: '/hotel/group-rfp', badge: 3 },
  { id: 'group-review', label: '集团报价审核', icon: 'analytics', href: '/hotel/group-review' },
  { id: 'template', label: '模版库', icon: 'template', href: '/templates' },
  { id: 'compliance', label: '履约监控', icon: 'compliance', href: '/compliance' },
  { id: 'contract', label: '合同与支付', icon: 'contract', href: '/contracts' },
  { id: 'settings', label: '账号管理', icon: 'settings', href: '/account' },
];

const enterpriseNavItems: NavItem[] = [
  { id: 'dashboard', label: '工作台', icon: 'dashboard', href: '/' },
  { id: 'projects', label: '项目管理', icon: 'projects', href: '/enterprise/projects' },
  { id: 'recommend', label: '企业协议结构分析', icon: 'map', href: '/recommendations' },
  { id: 'signing', label: '签约管理', icon: 'sign', href: '/signing', badge: 3 },
  { id: 'contract', label: '合同管理', icon: 'contract', href: '/enterprise/contracts' },
  { id: 'monitor', label: '履约监控', icon: 'analytics', href: '/monitoring' },
  { id: 'org', label: '机构管理', icon: 'building', href: '/organization' },
];

const navItemsByPortal: Record<string, NavItem[]> = {
  tmc: tmcNavItems,
  hotel: hotelNavItems,
  enterprise: enterpriseNavItems,
};

const portalTitles: Record<string, string> = {
  tmc: 'TMC Admin',
  hotel: 'Supplier Portal',
  enterprise: 'Enterprise Portal',
};

export function AppSidebar() {
  const { currentPortal } = usePortal();
  const location = useLocation();
  const navItems = navItemsByPortal[currentPortal];

  const isActive = (href: string) => {
    if (href === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(href);
  };

  return (
    <aside className="w-60 h-screen bg-sidebar border-r border-sidebar-border flex flex-col">
      {/* Logo */}
      <div className="h-16 px-5 flex items-center border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <img src={logoYihao} alt="YiHao" className="h-8 w-auto" />
          <div>
            <div className="font-semibold text-sm">企业协议签约平台</div>
            <div className="text-xs text-muted-foreground">{portalTitles[currentPortal]}</div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-3 overflow-y-auto">
        <div className="space-y-1">
          {navItems.map((item) => (
            <RouterNavLink
              key={item.id}
              to={item.href}
              className={cn(
                'w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                isActive(item.href)
                  ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                  : 'text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground'
              )}
            >
              <div className="flex items-center gap-3">
                {iconMap[item.icon]}
                <span>{item.label}</span>
              </div>
              {item.badge && (
                <span className="px-2 py-0.5 rounded-full bg-primary text-primary-foreground text-xs">
                  {item.badge}
                </span>
              )}
            </RouterNavLink>
          ))}
        </div>
      </nav>

      {/* User section */}
      <div className="p-3 border-t border-sidebar-border">
        <div className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-sidebar-accent cursor-pointer transition-colors">
          <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
            <span className="text-xs font-medium">管理</span>
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium truncate">管理员</div>
            <div className="text-xs text-muted-foreground truncate">admin@517na.com</div>
          </div>
          <ChevronDown className="w-4 h-4 text-muted-foreground" />
        </div>
      </div>
    </aside>
  );
}
