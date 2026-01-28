import { usePortal } from '@/contexts/PortalContext';
import { AppLayout } from '@/components/layout/AppLayout';
import { RoleSwitcher } from '@/components/shared/RoleSwitcher';
import { TMCDashboard } from '@/components/portals/TMCDashboard';
import { HotelDashboard } from '@/components/portals/HotelDashboard';
import { EnterpriseDashboard } from '@/components/portals/EnterpriseDashboard';

const Index = () => {
  const { currentPortal } = usePortal();

  const renderDashboard = () => {
    switch (currentPortal) {
      case 'tmc':
        return <TMCDashboard />;
      case 'hotel':
        return <HotelDashboard />;
      case 'enterprise':
        return <EnterpriseDashboard />;
      default:
        return <TMCDashboard />;
    }
  };

  return (
    <>
      <AppLayout>
        {renderDashboard()}
      </AppLayout>
      <RoleSwitcher />
    </>
  );
};

export default Index;
