import { requireUser } from "@/lib/session";
import { ProfileForm } from "@/components/forms/ProfileForm";

export const metadata = { title: "โปรไฟล์" };
export default async function Profile() {
  const user = await requireUser();
  return (
    <div className="card max-w-2xl p-6">
      <h1 className="font-display text-2xl font-bold">โปรไฟล์</h1>
      <p className="mb-5 text-muted">{user.email}</p>
      <ProfileForm user={user} />
    </div>
  );
}
