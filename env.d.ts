// env.d.ts
declare namespace NodeJS {
  interface ProcessEnv {
    MONGODB_URI: string;
    NEXTAUTH_SECRET: string;
    NEXTAUTH_URL: string;
    GOOGLE_CLIENT_ID: string;
    GOOGLE_CLIENT_SECRET: string;
    GITHUB_ID: string;
    GITHUB_SECRET: string;
    TOKEN_SECRET: string
    NEXT_PUBLIC_GEOAPIFY_KEY: string
    ORS_API_KEY: string
  }
}
