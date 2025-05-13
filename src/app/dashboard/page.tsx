import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";

export default async function UserDashboard() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login");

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
