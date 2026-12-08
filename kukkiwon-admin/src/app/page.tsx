import { redirect } from "next/navigation";
import { ADMIN_BASE } from "@/lib/admin-paths";

export default function RootPage() {
  redirect(ADMIN_BASE);
}