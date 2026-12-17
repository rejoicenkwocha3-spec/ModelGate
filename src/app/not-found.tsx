import Link from "next/link";
export default function NotFound() {
  return (<div className="flex min-h-screen flex-col items-center justify-center px-6 text-center"><p className="font-mono text-brand-400">404</p><h1 className="display-2 mt-3">Page not found</h1><p className="lead mt-4">The page you’re looking for doesn’t exist.</p><Link href="/" className="btn-primary mt-8">Back home</Link></div>);
}
