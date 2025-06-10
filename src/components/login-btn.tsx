"use client";
import { useSession, signIn, signOut } from "next-auth/react";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
export default function LoginButton() {
  const { data: session } = useSession();
  console.log("session", session);
  if (session) {
    return (
      <Popover>
        <PopoverTrigger>
          <Avatar>
            <AvatarImage src="https://github.com/shadcn.png" />
            <AvatarFallback>{session.user.name?.slice(0, 2)}</AvatarFallback>
          </Avatar>
        </PopoverTrigger>
        <PopoverContent
          sideOffset={5}
          side="left"
          align="start"
          className="w-48"
        >
          <div className="flex flex-col items-center">
            <Avatar className="mb-2">
              <AvatarImage src={session.user.image || ""} />
              <AvatarFallback>
                {session.user.name?.slice(0, 2) || "U"}
              </AvatarFallback>
            </Avatar>
            <p className="text-sm font-semibold">{session.user.name}</p>
            <Button
              onClick={() => signOut()}
              variant="outline"
              className="mt-2"
            >
              Sign Out
            </Button>
          </div>
        </PopoverContent>
      </Popover>
    );
  }
  return (
    <>
      <Button onClick={() => signIn()} variant="outline">
        {" "}
        Sign
      </Button>
    </>
  );
}
