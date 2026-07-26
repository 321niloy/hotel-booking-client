// "use client";

// import { useRouter, useSearchParams } from "next/navigation";
// import { useState } from "react";

// export default function Filters() {
//   const router = useRouter();
//   const searchParams = useSearchParams();

//   const [search, setSearch] = useState(
//     searchParams.get("search") || ""
//   );

//   const updateSearch = () => {
//     const params = new URLSearchParams(
//       searchParams.toString()
//     );

//     if (search) {
//       params.set("search", search);
//     } else {
//       params.delete("search");
//     }

//     router.push(`/hotels?${params.toString()}`);
//   };

//   const selectCity = (city: string) => {
//     const params = new URLSearchParams(
//       searchParams.toString()
//     );

//     params.set("city", city);

//     router.push(`/hotels?${params.toString()}`);
//   };

//   return (
//     <aside className="space-y-4">
//       <input
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//         placeholder="Search hotel..."
//         className="w-full border p-3 rounded"
//       />

//       <button
//         onClick={updateSearch}
//         className="w-full bg-black text-white p-3 rounded"
//       >
//         Search
//       </button>

//       <button
//         onClick={() => selectCity("Paris")}
//         className="block w-full border p-3 rounded"
//       >
//         Paris
//       </button>

//       <button
//         onClick={() => selectCity("Tokyo")}
//         className="block w-full border p-3 rounded"
//       >
//         Tokyo
//       </button>
//     </aside>
//   );
// }