"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  MessageCircle,
  MapPin,
  Pill,
  Brain,
  User,
} from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname() || "";

  const menuItems = [
    { name: "Overview", icon: Home, path: "/dashboard" },
    { name: "AI Companion", icon: MessageCircle, path: "/dashboard/chatassistant" },
    { name: "Nearby Hospital", icon: MapPin, path: "/dashboard/nearby-hospital" },
    { name: "Nearby Pharmacy", icon: Pill, path: "/dashboard/nearby-pharmacy" },
    { name: "Meditation", icon: Brain, path: "/dashboard/meditation" },
    { name: "Account Settings", icon: User, path: "/dashboard/account" },
  ];

  return (
    <div className="w-64 h-screen bg-cyan-100 p-5 flex flex-col gap-4 fixed left-0 top-0">
      
      {/* Title */}
      <h2 className="text-xl font-bold mb-4">Dashboard</h2>

      {/* Menu */}
      <div className="flex flex-col gap-2">
        {menuItems.map((item, index) => {
          const Icon = item.icon;

          // ✅ FIXED ACTIVE LOGIC
          const isActive =
            item.path === "/dashboard"
              ? pathname === "/dashboard"
              : pathname.startsWith(item.path);

          return (
            <Link
              key={index}
              href={item.path}
              className={`flex items-center gap-3 px-4 py-2 rounded-lg transition ${
                isActive
                  ? "bg-cyan-300 font-semibold border-l-4 border-cyan-600"
                  : "hover:bg-cyan-200"
              }`}
            >
              <Icon size={18} />
              {item.name}
            </Link>
          );
        })}
      </div>
    </div>
  );
}