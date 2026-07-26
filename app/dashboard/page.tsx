import React from 'react';

export default async function Dashboard() {
  // Mock data for administrative overview stats
  const stats = [
    { label: "Today's Check-ins", value: "32", change: "+12% vs yesterday" },
    { label: "Current Occupancy", value: "84%", change: "78 rooms occupied" },
    { label: "Pending Requests", value: "07", change: "Requires attention" },
  ];

  // Quick action shortcuts for hotel managers
  const quickActions = [
    { title: "Manage Bookings", desc: "View, edit, or cancel guest reservations.", icon: "🛎️" },
    { title: "Room Availability", desc: "Adjust inventory, rates, and block dates.", icon: "🔑" },
    { title: "Guest Relations", desc: "Respond to special requests and reviews.", icon: "✉️" },
    { title: "Financial Reports", desc: "Review daily payouts and revenue analytics.", icon: "📈" },
  ];

  return (
    <div className="bg-[#1C1C1D] min-h-screen text-white font-['Inter',sans-serif] antialiased selection:bg-[#78B800] selection:text-[#1C1C1D]">
      
      {/* Top Navigation Bar */}
      <nav className="border-b border-white/5 bg-[#242426]/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-[#78B800]" />
            <span className="font-['Playfair_Display',serif] text-[24px] font-bold tracking-wide">LUXE_OS</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-[16px] font-medium text-white">Alexander Vance</p>
              <p className="text-xs text-gray-500 uppercase tracking-wider">General Manager</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-white/10 border border-white/10 flex items-center justify-center font-bold text-[#78B800]">
              AV
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-16">
        
        {/* Welcome Hero Header Section */}
        <header className="mb-16">
          <span className="text-[#78B800] uppercase tracking-widest font-semibold text-sm block mb-3">Management Console</span>
          <h1 className="font-['Playfair_Display',serif] text-[48px] md:text-[64px] font-bold leading-tight mb-4">
            Welcome Back, Command
          </h1>
          <p className="text-[16px] text-gray-400 leading-relaxed max-w-2xl">
            Here is your operational snapshot for today. Monitor properties, manage incoming guests, and keep reservation metrics running seamlessly.
          </p>
        </header>

        {/* Real-time Summary Cards Section */}
        <section className="mb-16">
          <div className="flex justify-between items-end mb-8">
            <h2 className="font-['Playfair_Display',serif] text-[32px] font-bold">
              Find Your Perfect Hotel
            </h2>
            <span className="text-xs text-[#78B800] bg-[#78B800]/10 px-3 py-1 rounded-full uppercase font-mono tracking-wider animate-pulse">
              ● Live Metrics
            </span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stats.map((stat, idx) => (
              <div key={idx} className="bg-[#242426] border border-white/5 rounded-xl p-6 shadow-lg group hover:border-[#78B800]/30 transition duration-300">
                <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">{stat.label}</p>
                <p className="font-['Playfair_Display',serif] text-[48px] font-bold text-white group-hover:text-[#78B800] transition duration-300 leading-none mb-3">
                  {stat.value}
                </p>
                <p className="text-[16px] text-gray-400 font-medium">{stat.change}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Administrative Quick Actions Component */}
        <section className="border-t border-white/5 pt-16">
          <div className="mb-10">
            <h3 className="font-['Playfair_Display',serif] text-[32px] font-bold mb-2">
              Top Destinations
            </h3>
            <p className="text-[16px] text-gray-400">Select an administrative terminal route below to modify operations.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickActions.map((action, idx) => (
              <div key={idx} className="bg-[#242426] rounded-xl p-6 shadow-lg border border-white/5 flex flex-col justify-between group cursor-pointer hover:bg-[#2a2a2d] transition duration-300">
                <div>
                  <div className="text-3xl mb-4 bg-[#1C1C1D] w-12 h-12 rounded-lg flex items-center justify-center border border-white/5">
                    {action.icon}
                  </div>
                  <h4 className="font-['Playfair_Display',serif] text-[24px] font-bold mb-2 text-white group-hover:text-[#78B800] transition duration-300">
                    {action.title}
                  </h4>
                  <p className="text-[16px] text-gray-400 leading-relaxed mb-6">
                    {action.desc}
                  </p>
                </div>
                <span className="text-[#78B800] text-[16px] font-semibold flex items-center gap-1 group-hover:translate-x-2 transition duration-300">
                  Launch Console →
                </span>
              </div>
            ))}
          </div>
        </section>

      </main>
    </div>
  );
}
