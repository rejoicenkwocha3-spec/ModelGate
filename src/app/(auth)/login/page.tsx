import type { Metadata } from "next";
import { LoginForm } from "../forms";
export const metadata: Metadata = { title: "Login" };
export default function Page() { return <LoginForm />; }
