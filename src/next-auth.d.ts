import NextAuth, { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
        provider: string
        isNewUser : boolean
    } & DefaultSession["user"];
  }

  interface User {
    _id: string;
    name: string;
    email: string;
      provider: string
  
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    _id: string;
    provider: string  
     isNewUser : boolean 
  }
}
