"use client"
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { hasCustomGetInitialProps } from "next/dist/build/utils";

export default function SetPassword() {
  const router = useRouter()
  const { data: session } = useSession();

  const [error, setError] = useState("");

  console.log(session?.user.hasPassword)
  
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    const password = (form.elements.namedItem("password") as HTMLInputElement)
      .value;
    const confirmpassword = (
      form.elements.namedItem("confirmpassword") as HTMLInputElement
    ).value;

     const email = session?.user.email

     
    const verifyPassword = password === confirmpassword;

    if (!verifyPassword) {
      setError("Password does not match");
      return;
    }

    const res = await fetch("/api/update-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Something went wrong");
    } else if (res.ok) {
      router.replace('/')
      
    }else{
      console.error(data.message)
    }

  };
  return (
    <div className="flex h-[85vh] justify-center items-center">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Create a Password</CardTitle>
          <CardDescription>
            Password must be Strong. An easy one can cause data leak
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit}>
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" required />
              </div>
              <div className="grid gap-2">
                <div className="flex items-center">
                  <Label htmlFor="confirmpassword">Confirm Password</Label>
                </div>
                <Input id="confirmpassword" type="password" required />
              </div>
            </div>

            <div className="w-full h-20 p-2">
              <ul className="text-[10px] font-bold space-y-1">
                <li>Password must be at least 8 characters long</li>
                <li>Include at least one uppercase and one lowercase letter</li>
                <li>Include at least one number (0-9)</li>
                <li>Include at least one special character (@, #, $, etc.)</li>
              </ul>
            </div>

            <div className="flex mt-3">
              <Button type="submit" className="w-full">
                Sign Up
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
