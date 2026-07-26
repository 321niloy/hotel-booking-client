import { withAuth } from "next-auth/middleware";

// Explicitly wrap and export the function so Next.js can read it
export default withAuth(
  function proxy(req) {
    // Custom logic can go here if needed
  }
);

export const config = { 
  matcher: ["/dashboard"] 
};
