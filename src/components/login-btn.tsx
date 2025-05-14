import { useSession, signIn, signOut } from "next-auth/react";
import { Button } from "./ui/button";
export default function LoginButton() {
  const { data: session } = useSession();
  console.log("session", session);
  if (session) {
    return (
      <>
        Signed in as {session.user.email} <br />
        <button onClick={() => signOut()}>Sign out</button>
      </>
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
