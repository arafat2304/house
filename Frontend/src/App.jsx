import { useState } from "react";
import {
  LayoutDashboard,
  Receipt,
  Hammer,
  FileText,
} from "lucide-react";

import Dashboard from "./pages/Dashboard";
import Expenses from "./pages/Expenses";
import Progress from "./pages/Progress";
import Reports from "./pages/Reports";

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "expenses", label: "Expenses", icon: Receipt },
];

export default function App() {
  const [route, setRoute] = useState("dashboard");

  return (
    <div className="min-h-screen flex bg-gray-100">

      {/* SIDEBAR */}
      <aside className="w-64 bg-white shadow-lg hidden md:flex flex-col">
        <div className="p-5 border-b">
          <h1 className="text-2xl font-bold text-blue-600">
            🏠 House Dashboard
          </h1>
          <p className="text-sm text-gray-500">Track your construction</p>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setRoute(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition 
                  ${
                    route === item.id
                      ? "bg-blue-600 text-white shadow"
                      : "hover:bg-blue-50 text-gray-700"
                  }`}
              >
                <Icon size={20} />
                <span className="text-md font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t text-center text-xs text-gray-500">
          © {new Date().getFullYear()} Home Project
        </div>
      </aside>

      {/* MOBILE NAV */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white shadow-lg flex justify-around p-2 border-t">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setRoute(item.id)}
              className={`flex flex-col items-center p-2 ${
                route === item.id ? "text-blue-600" : "text-gray-500"
              }`}
            >
              <Icon size={22} />
              <span className="text-xs">{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* PAGE CONTENT */}
      <main className="flex-1 p-6 md:ml-64">
        {route === "dashboard" && <Dashboard />}
        {route === "expenses" && <Expenses />}
      </main>
    </div>
  );
}
