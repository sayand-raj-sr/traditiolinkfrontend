import React from 'react';
import {
  Sidebar,
  SidebarItem,
  SidebarItemGroup,
  SidebarItems,
} from "flowbite-react";
import {
  HiChartPie, HiCalendar, HiColorSwatch,
  HiCollection, HiPhotograph, HiCash, HiCog,
  HiLogout, HiStar, HiDatabase
} from "react-icons/hi";

function Adminsidebar() {
  return (
    // Removed border-r and added a soft outer shadow for a "floating" feel
    <div className="h-screen sticky top-0 z-40">
      <Sidebar 
        aria-label="Admin Sidebar" 
        // Using a sophisticated deep navy/charcoal mix with custom padding
        className="h-full w-64 [&>div]:bg-[#0f172a] [&>div]:px-4 [&>div]:py-6"
      >
        <SidebarItems>
          {/* Main Menu - Minimalist Header */}
          <div className="mb-2 px-4 text-[10px] font-bold text-blue-500 uppercase tracking-[2px]">
            General
          </div>
          <SidebarItemGroup className="border-none space-y-1">
            <SidebarItem 
              href="/admin" 
              icon={HiChartPie}
              className="group text-slate-400 hover:bg-gradient-to-r hover:from-blue-600/20 hover:to-transparent hover:text-white transition-all duration-300 rounded-xl"
            >
              Dashboard
            </SidebarItem>
            
            <SidebarItem 
              href="/admin/alldata" 
              icon={HiDatabase}
              className="group text-slate-400 hover:bg-gradient-to-r hover:from-blue-600/20 hover:to-transparent hover:text-white transition-all duration-300 rounded-xl"
            >
              System Data
            </SidebarItem>
          </SidebarItemGroup>

          {/* Management - Using a subtle top margin instead of a hard line */}
          <div className="mt-8 mb-2 px-4 text-[10px] font-bold text-blue-500 uppercase tracking-[2px]">
            Management
          </div>
          <SidebarItemGroup className="border-none space-y-1 pt-0">
            {[
              { name: "Events", icon: HiCalendar, path: "/admin/events" },
              { name: "Event Handlers", icon: HiColorSwatch, path: "/admin/addhandler" },
              { name: "Bookings", icon: HiCollection, path: "/admin/bookings" },
              { name: "Payments", icon: HiCash, path: "/admin/payment" },
              { name: "Gallery", icon: HiPhotograph, path: "/admin/gallery" },
              { name: "Reviews", icon: HiStar, path: "/admin/viewreviews" },
            ].map((item) => (
              <SidebarItem 
                key={item.name}
                href={item.path} 
                icon={item.icon}
                className="text-slate-400 hover:bg-slate-800/50 hover:text-white transition-all duration-200 rounded-xl"
              >
                {item.name}
              </SidebarItem>
            ))}
          </SidebarItemGroup>

          {/* Footer Section */}
          <div className="mt-auto pt-10">
            <SidebarItemGroup className="border-none pt-0">
              <SidebarItem 
                href="/admin/settings" 
                icon={HiCog}
                className="text-slate-500 hover:text-white transition-all rounded-xl"
              >
                Settings
              </SidebarItem>

              <SidebarItem 
                href="/" 
                icon={HiLogout} 
                className="mt-2 bg-red-500/5 text-red-400 hover:bg-red-500 hover:text-white transition-all duration-300 rounded-xl border border-red-500/10"
              >
                Sign Out
              </SidebarItem>
            </SidebarItemGroup>
          </div>
        </SidebarItems>
      </Sidebar>
    </div>
  );
}

export default Adminsidebar;