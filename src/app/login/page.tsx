"use client";
import { useSession } from "next-auth/react";
import { LoginForm } from "@/components/login-form";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

function LoginPage() {
  const { data: session } = useSession();
  const router = useRouter();
  useEffect(() => {
    if (session) {
      router.push("/");
    }
  }, [session, router]);

  return (
    <div className="bg-[url('/image/bg-trip3.jpg')] bg-cover bg-center flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
      <div className="flex w-full max-w-sm flex-col gap-6">
        {session ? (
          <>  Hello
            <p className="text-center">
              Go to the home page to start planning your trip!
            </p>
          </>
        ) : (
          <LoginForm />
        )}
      </div>
    </div>
  );
}

export default LoginPage;
