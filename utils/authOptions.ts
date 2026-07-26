// utils/authOptions.ts
import { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import GithubProvider from "next-auth/providers/github";

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_ID!,
      clientSecret: process.env.GOOGLE_SECRET!
    }),
    GithubProvider({
      clientId: process.env.GITHUB_ID!,
      clientSecret: process.env.GITHUB_SECRET!,
    }),
  ],

  callbacks: {
    async signIn({ user, account }) {
      if (account?.type !== "oauth") return true;

      console.log("=== SIGNIN CALLBACK TRIGGERED ===");
      console.log("User:", user);
      console.log("Account:", account);

      
      const baseUrl = process.env.NEXT_PUBLIC_BACKEND_URL || process.env.NEXT_PUBLIC_BACKEND_URL;
      console.log("Backend URL:", baseUrl);

      if (!baseUrl) {
        console.error("BACKEND_URL is undefined!");
        return true;
      }

      const payload = {
        name: user.name,
        email: user.email,
        image: user.image,
        password: "userONE"
      };

      console.log("Sending payload:", payload);

      try {
        const response = await fetch(`${baseUrl}/api/v1/users/create-user`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        // ✅ Step 3: Log the actual response
        const responseText = await response.text();
        console.log("Response status:", response.status);
        console.log("Response body:", responseText);

        if (!response.ok) {
          console.error("Backend returned error:", response.status, responseText);
        } else {
          console.log("User synced successfully");
        }

        return true;
      } catch (error) {
        console.error("Fetch failed:", error);
        return true;
      }
    },
  },

  pages: {
    signIn: "/login",
  },

  secret: process.env.NEXTAUTH_SECRET,
};