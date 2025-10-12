import NextAuth, { NextAuthOptions } from "next-auth";
import GithubProvider from "next-auth/providers/github";
import CredentialsProvider from "next-auth/providers/credentials";
import connectDB from "@/lib/db";
import { IUser, User } from "@/app/model/user";

import crypto from "crypto";

import bcrypt from "bcryptjs";

function generateRandomPassword(length: number = 12) {
  return crypto
    .randomBytes(Math.ceil(length / 2))
    .toString("hex")
    .slice(0, length);
}

export const authOptions: NextAuthOptions = {
  providers: [
    GithubProvider({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET,
      authorization: {
        params: { scope: "read:user user:email" }, // ✅ ensures private emails too
      },
    }),

    CredentialsProvider({
      name: "Credentials",

      credentials: {
        email: { label: "Email", type: "text", placeholder: "jsmith" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials: any): Promise<any> {
        // Connect to database
        await connectDB();

        const isUser = await User.findOne({ email: credentials.email });
        if (!isUser) {
          throw new Error("No user found with this email, please sign up");
        }
        const isValidPassword = bcrypt.compare(
          credentials.password,
          isUser.password
        );
        if (!isValidPassword) {
          throw new Error("Incorrect password");
        }
        return { _id: isUser._id, email: isUser.email, name: isUser.name };
      },
    }),
  ],
  pages: {
    signIn: "/login",
  },
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async signIn({ user, account }) {
      await connectDB();

      const ifUserExist = await User.findOne<IUser>({ email: user.email });

      if (!ifUserExist) {
        const randomPassword = generateRandomPassword(12);
        const hashPassword = await bcrypt.hash(randomPassword, 12);
        console.log(randomPassword)
        await User.create({
          name: user.name,
          email: user.email,
          provider: account?.provider,
          image: user.image,
          password: hashPassword,
        });

        (user as any).isNewUser = true
      }
      return true;
    },

    async jwt({ token, user, account }) {
      if (user) {
        token._id = user._id;
        token.email = user.email;
        token.name = user.name;
        token.isNewUser = (user as any).isNewUser ?? false

        if (account) {
          token.provider = account.provider; 
        }
      }
      return token;
    },
    async session({ session, token }) {
      if (token) {
        session.user.id = token._id;
        session.user.name = token.name;
        session.user.email = token.email;
        session.user.provider = token.provider;
        session.user.isNewUser = token.isNewUser
      }
      return session;
    },
  },

  secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
