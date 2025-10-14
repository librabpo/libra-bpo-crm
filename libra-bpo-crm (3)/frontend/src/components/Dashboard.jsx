import React from "react";

const Dashboard = () => {
  const stats = [
    { title: "Total Clients", value: 42 },
    { title: "Active Deals", value: 8 },
    { title: "Pending Follow-ups", value: 5 },
  ];

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-4">Dashboard Overview</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="p-4 bg-white shadow rounded-lg border text-center"
          >
            <h3 className="text-gray-600 text-sm">{stat.title}</h3>
            <p className="text-2xl font-bold text-blue-600">{stat.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;