import { getServerSession } from "next-auth/next";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";

export default async function UserDashboard() {
  const session = await getServerSession(authOptions);

  // Debug log - remove after confirming role
  console.log("Session user role:", session?.user?.role);

  if (!session || session.user.role?.toLowerCase() !== "member") {
    redirect("/sign-in");
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Welcome, {session.user.name}</h1>
      <ul className="space-y-2 mt-4">
        <li>📅 View Subscriptions</li>
        <li>📋 Attendance History</li>
        <li>📝 Profile Info</li>
        <li>⚙️ Settings</li>
      </ul>
    </div>
  );
}
