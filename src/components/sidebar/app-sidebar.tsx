import * as React from 'react';
import { LayoutGrid, LogOut, ChevronsLeft, ChevronsRight, SquareCheckBig, UserRoundCheck, PenSquare, Clock } from 'lucide-react';
import { useNavigate } from 'react-router';
import { NavMain } from '@/components/nav-main';
import { Sidebar, SidebarContent, SidebarFooter, SidebarMenu, SidebarMenuButton, SidebarRail, SidebarSeparator, useSidebar } from '@/components/ui/sidebar';
import { environment } from '@/config';
import { clearAllStorage } from '@/lib/helperFunction';
import { NavItem } from '@/types/types';
import { useAppSelector } from '@/app/hooks';
import { AppDispatch, RootState } from '@/app/store';
import { useDispatch } from 'react-redux';
import { fetchKraStatus } from '@/features/user/kraSlice';
import { VawForm2025 } from '@/pages/admin/2025/VawForm2025';

export function AppSidebar(props: React.ComponentProps<typeof Sidebar>) {
  const { state, toggleSidebar } = useSidebar();
  const user = useAppSelector((state: RootState) => state.user);
  const dispatch = useDispatch<AppDispatch>();
  const allNavItems: NavItem[] = [
    {
      title: 'Vaw Form',
      url: '/',
      icon: LayoutGrid,
      roles: ['user'],
    },
    {
      title: 'Vaw Form 2025',
      url: '/2025/VawForm2025',
      icon: LayoutGrid,
      roles: ['user'],
    },

  ];
  React.useEffect(() => {
    if (user.EmpCode) {
      dispatch(fetchKraStatus(user.EmpCode));
    }
  }, [user]);
  const handleLogout = () => {
    clearAllStorage();
    window.location.href = environment.exitUrl;
  };

  const ToggleIcon = state === 'collapsed' ? ChevronsRight : ChevronsLeft;

  const menuButtonBaseClass =
    'transition-all duration-300 ease-in-out h-full w-full cursor-pointer active:bg-primary hover:bg-primary hover:text-white [&>svg]:size-7';

  return (
    <Sidebar collapsible="icon" {...props}>
      <div className="flex justify-end md:pt-[90px] px-2">
        <ToggleIcon onClick={toggleSidebar} className="w-8 h-8 cursor-pointer" />
      </div>
      <SidebarSeparator />
      <SidebarContent className="flex justify-between">
        <NavMain items={allNavItems} />
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuButton onClick={handleLogout} tooltip="Exit" asChild className={menuButtonBaseClass}>
            <div className="flex items-center gap-2">
              <LogOut size={24} />
              <span>Exit</span>
            </div>
          </SidebarMenuButton>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
