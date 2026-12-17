import type { Metadata } from "next";
import { ResetForm } from "../forms";
export const metadata: Metadata = { title: "Reset password" };
export default function Page() { return <ResetForm />; }
