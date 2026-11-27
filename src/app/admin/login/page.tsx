import { redirect } from "next/navigation";
import { LoginForm } from "@/components/admin/entity-form";
import { isAdmin, usingDevPassword } from "@/lib/admin/auth";
import { login } from "../actions";

export default async function AdminLogin() {
  if (await isAdmin()) redirect("/admin");
  return (
    <div className="py-10">
      <LoginForm action={login} devHint={usingDevPassword()} />
    </div>
  );
}
