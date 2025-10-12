"use client";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,

  NavigationMenuList,
  NavigationMenuTrigger,

} from "@/components/ui/navigation-menu";

import { Button } from "@/components/ui/button";
import { signOut, useSession } from "next-auth/react";
import Link from "next/link";
import css from 'globals'


const Navbar = () => {
  const { data: session } = useSession();

  return (
    
<nav className="w-full flex items-center justify-around h-[80px] px-4 py-2">
<h1 className="text-xl font-bold text-white cursor-pointer transition-transform duration-300 ease-in-out hover:scale-110">
    CostMyTrip
  </h1>

      <div className="flex gap-2">
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Our Services</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="flex flex-col gap-2 p-4 w-[250px]">
                  <li className="">
                    <h1>Cost Estimate Calucaltor</h1>
                  </li>
                  <li>
                    <h1>Cost Estimate Calucaltor</h1>
                  </li>
                  <li>
                    <h1>Cost Estimate Calucaltor</h1>
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
        {session ? (
          <Button
            onClick={() => signOut()}
            className="cursor-pointer text-[15px] font-bold"
            variant={"secondary"}
          >
            Logout
          </Button>
        ) : (
          <Link href={"/login"}>
            <Button
              className="cursor-pointer text-[15px] font-bold"
              variant={"secondary"}
            >
              Login
            </Button>
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
