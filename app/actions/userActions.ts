// // app/actions/userActions.ts
// "use server";

// import axios from "axios";

// export async function createUserFromSession(userData: { name: string; email: string; image: string }) {
//   try {
//     const baseUrl = process.env.NEXT_PUBLIC_BACKEND_URL;

//     // 1. Fetch existing users to check for duplicates
//     const checkResponse = await axios.get(`${baseUrl}/api/v1/users/`);
//     const existingUsers = checkResponse.data?.data || checkResponse.data; // Adjust based on your API response structure

//     // 2. Look for a matching email
//     const userExists = existingUsers.some((user: any) => user.email === userData.email);

//     if (userExists) {
//       return { success: true, message: "User already exists, skipping creation." };
//     }

//     // 3. Post new user if no match is found
//     const response = await axios.post(
//       `${baseUrl}/api/v1/users/create-user`,
//       {
//         name: userData.name,
//         email: userData.email,
//         image: userData.image,
//         password: "Generated", 
//       },
//       {
//         headers: {
//           "Content-Type": "application/json",
//         },
//       }
//     );

//     return { success: true, data: response.data };
//   } catch (error: any) {
//     console.error("Failed to sync user session:", error?.response?.data || error.message);
//     return { success: false, error: "Data entry failed" };
//   }
// }
