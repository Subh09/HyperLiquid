"use client";

import React, { useState, useEffect } from "react";
import { UserModal } from "./components/UserModal";
import { UserCard } from "./components/UserCard";
import { SearchBar } from "./components/SearchBar";
import { WalletConnect } from "./components/WalletConnect";
import { ThemeToggle } from "./components/ThemeToggle";
import { mockData } from "./data/mockData";
import { User } from "./types/types";

export default function Home() {
  const [users, setUsers] = useState<User[]>([]);
  const [filtered, setFiltered] = useState<User[]>([]);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  // Ensure mock data is loaded
  useEffect(() => {
    if (mockData.mockUsers.length > 0) {
      setUsers(mockData.mockUsers);
      setFiltered(mockData.mockUsers);
    }
  }, []);

  return (
    <main className="min-h-screen bg-background text-text">
      <header className="sticky top-0 z-20 bg-surface border-b border-border backdrop-blur">
        <div className="container mx-auto py-4 flex justify-between items-center">
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-primaryHover bg-clip-text text-transparent">Hyperliquid Identity</h1>
            <span className="text-sm text-textSecondary font-medium">.hl Dashboard</span>
          </div>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <WalletConnect />
          </div>
        </div>
      </header>
      <section className="text-center mt-10">
        <h2 className="text-3xl font-bold mb-2 bg-gradient-to-r from-text to-textSecondary bg-clip-text text-transparent">Discover .hl Identities</h2>
        <p className="text-lg text-textSecondary max-w-2xl mx-auto mb-8">
          Explore the Hyperliquid community through verified identities, reputation scores, and achievement badges.
        </p>
        <SearchBar
          users={users}
          onSearch={setFiltered}
          onUserSelect={setSelectedUser}
        />
      </section>
      <section className="container mx-auto my-12">
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <StatCard label="Total Users" value={users.length.toString()} />
          <StatCard label="Total Volume" value="$8.2B" />
          <StatCard label="Unique Badges" value="45" />
          <StatCard label="Verified Users" value={`${users.length > 0 ? Math.round((users.filter(u => u.verified).length / users.length) * 100) : 0}%`} />
        </div>
        <div className="mb-6">
          <h3 className="text-2xl font-semibold">Community Members</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {filtered.map((user) => (
            <UserCard
              key={user.hlName}
              user={user}
              onClick={() => setSelectedUser(user)}
            />
          ))}
          {filtered.length === 0 && (
            <div className="col-span-full text-center py-12">
              <h3>No users found</h3>
              <p>Try adjusting your search or filters</p>
            </div>
          )}
        </div>
      </section>
      {selectedUser && (
        <UserModal user={selectedUser} onClose={() => setSelectedUser(null)} />
      )}
      <footer className="bg-surface border-t border-border mt-16 py-8">
        <div className="container mx-auto grid md:grid-cols-3 gap-8 mb-6">
          <div>
            <h4 className="text-lg font-semibold mb-2">Hyperliquid Identity</h4>
            <p className="text-textSecondary">Showcasing the decentralized identity system for the Hyperliquid ecosystem.</p>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-2">Resources</h4>
            <ul className="flex flex-col gap-2 text-textSecondary">
              <li><a href="https://hyperliquid.xyz" target="_blank" rel="noopener">Hyperliquid</a></li>
              <li><a href="https://docs.hyperliquid.xyz" target="_blank" rel="noopener">Documentation</a></li>
              <li><a href="https://discord.gg/hyperliquid" target="_blank" rel="noopener">Discord</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-2">Community</h4>
            <ul className="flex flex-col gap-2 text-textSecondary">
              <li><a href="https://twitter.com/hyperliquid_x" target="_blank" rel="noopener">Twitter</a></li>
              <li><a href="https://github.com/hyperliquid-dex" target="_blank" rel="noopener">GitHub</a></li>
              <li><a href="https://blog.hyperliquid.xyz" target="_blank" rel="noopener">Blog</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-border text-center text-textSecondary mt-4 pt-2 text-sm">
          © 2024 Hyperliquid Identity Dashboard. Built for the community.
        </div>
      </footer>
    </main>
  );
}

// Stat card for stats section
function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-bg1 p-6 rounded-lg text-center border border-card transition-all">
      <div className="text-2xl font-bold text-text mb-1">{value}</div>
      <div className="text-sm text-textSecondary font-medium">{label}</div>
    </div>
  );
}


// "use client";

// import React, { useState, useEffect } from "react";
// import { UserModal } from "./components/UserModal";
// import { UserCard } from "./components/UserCard";
// import { SearchBar } from "./components/SearchBar";
// import { WalletConnect } from "./components/WalletConnect";
// import { ThemeToggle } from "./components/ThemeToggle";
// import { mockData } from "./data/mockData";
// import { User } from "./types/types";

// export default function Home() {
//   const [users, setUsers] = useState<User[]>([]);
//   const [filtered, setFiltered] = useState<User[]>([]);
//   const [selectedUser, setSelectedUser] = useState<User | null>(null);

//   // load mock data initially
//   useEffect(() => {
//     if (mockData.mockUsers.length > 0) {
//       setUsers(mockData.mockUsers);
//       setFiltered(mockData.mockUsers);
//     }
//   }, []);

//   // Function to search .hl names via Express backend
//   async function handleSearch(query: string) {
//     if (!query) {
//       setFiltered(users);
//       return;
//     }
//     try {
//       const res = await fetch(`http://localhost:80/lookup/${query}`);
//       if (!res.ok) throw new Error("Failed request");
//       const data = await res.json();

//       // Transform API response → User type
//       const apiUser: User = {
//         hlName: query,
//         address: data.address || "N/A",
//         verified: true,
//         badges: ["hl-verified"],
//         reputation: Math.floor(Math.random() * 100), // you can replace with real data
//       };

//       setFiltered([apiUser]);
//     } catch (err) {
//       console.error("Lookup error:", err);
//       setFiltered([]); // show "no users found"
//     }
//   }

//   return (
//     <main className="min-h-screen bg-background text-text">
//       {/* Header */}
//       <header className="sticky top-0 z-20 bg-surface border-b border-border backdrop-blur">
//         <div className="container mx-auto py-4 flex justify-between items-center">
//           <div>
//             <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-primaryHover bg-clip-text text-transparent">
//               Hyperliquid Identity
//             </h1>
//             <span className="text-sm text-textSecondary font-medium">
//               .hl Dashboard
//             </span>
//           </div>
//           <div className="flex items-center gap-4">
//             <ThemeToggle />
//             <WalletConnect />
//           </div>
//         </div>
//       </header>

//       {/* Hero */}
//       <section className="text-center mt-10">
//         <h2 className="text-3xl font-bold mb-2 bg-gradient-to-r from-text to-textSecondary bg-clip-text text-transparent">
//           Discover .hl Identities
//         </h2>
//         <p className="text-lg text-textSecondary max-w-2xl mx-auto mb-8">
//           Explore the Hyperliquid community through verified identities,
//           reputation scores, and achievement badges.
//         </p>

//         {/* Pass API-powered search to SearchBar */}
//         <SearchBar
//           users={users}
//           onSearch={(list) => handleSearch(list)} // override with backend search
//           onUserSelect={setSelectedUser}
//         />
//       </section>

//       {/* Stats */}
//       <section className="container mx-auto my-12">
//         <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 mb-8">
//           <StatCard label="Total Users" value={users.length.toString()} />
//           <StatCard label="Total Volume" value="$8.2B" />
//           <StatCard label="Unique Badges" value="45" />
//           <StatCard
//             label="Verified Users"
//             value={`${
//               users.length > 0
//                 ? Math.round(
//                     (users.filter((u) => u.verified).length / users.length) * 100
//                   )
//                 : 0
//             }%`}
//           />
//         </div>

//         {/* User Grid */}
//         <div className="mb-6">
//           <h3 className="text-2xl font-semibold">Community Members</h3>
//         </div>
//         <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
//           {filtered.map((user) => (
//             <UserCard
//               key={user.hlName}
//               user={user}
//               onClick={() => setSelectedUser(user)}
//             />
//           ))}
//           {filtered.length === 0 && (
//             <div className="col-span-full text-center py-12">
//               <h3>No users found</h3>
//               <p>Try adjusting your search or filters</p>
//             </div>
//           )}
//         </div>
//       </section>

//       {/* Modal */}
//       {selectedUser && (
//         <UserModal user={selectedUser} onClose={() => setSelectedUser(null)} />
//       )}

//       {/* Footer */}
//       <footer className="bg-surface border-t border-border mt-16 py-8">
//         <div className="container mx-auto grid md:grid-cols-3 gap-8 mb-6">
//           <div>
//             <h4 className="text-lg font-semibold mb-2">Hyperliquid Identity</h4>
//             <p className="text-textSecondary">
//               Showcasing the decentralized identity system for the Hyperliquid
//               ecosystem.
//             </p>
//           </div>
//           <div>
//             <h4 className="text-lg font-semibold mb-2">Resources</h4>
//             <ul className="flex flex-col gap-2 text-textSecondary">
//               <li>
//                 <a href="https://hyperliquid.xyz" target="_blank" rel="noopener">
//                   Hyperliquid
//                 </a>
//               </li>
//               <li>
//                 <a
//                   href="https://docs.hyperliquid.xyz"
//                   target="_blank"
//                   rel="noopener"
//                 >
//                   Documentation
//                 </a>
//               </li>
//               <li>
//                 <a
//                   href="https://discord.gg/hyperliquid"
//                   target="_blank"
//                   rel="noopener"
//                 >
//                   Discord
//                 </a>
//               </li>
//             </ul>
//           </div>
//           <div>
//             <h4 className="text-lg font-semibold mb-2">Community</h4>
//             <ul className="flex flex-col gap-2 text-textSecondary">
//               <li>
//                 <a
//                   href="https://twitter.com/hyperliquid_x"
//                   target="_blank"
//                   rel="noopener"
//                 >
//                   Twitter
//                 </a>
//               </li>
//               <li>
//                 <a
//                   href="https://github.com/hyperliquid-dex"
//                   target="_blank"
//                   rel="noopener"
//                 >
//                   GitHub
//                 </a>
//               </li>
//               <li>
//                 <a
//                   href="https://blog.hyperliquid.xyz"
//                   target="_blank"
//                   rel="noopener"
//                 >
//                   Blog
//                 </a>
//               </li>
//             </ul>
//           </div>
//         </div>
//         <div className="border-t border-border text-center text-textSecondary mt-4 pt-2 text-sm">
//           © 2024 Hyperliquid Identity Dashboard. Built for the community.
//         </div>
//       </footer>
//     </main>
//   );
// }

// // Stat card for stats section
// function StatCard({ label, value }: { label: string; value: string }) {
//   return (
//     <div className="bg-bg1 p-6 rounded-lg text-center border border-card transition-all">
//       <div className="text-2xl font-bold text-text mb-1">{value}</div>
//       <div className="text-sm text-textSecondary font-medium">{label}</div>
//     </div>
//   );
// }
