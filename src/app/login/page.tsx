import { LoginForm } from "@/components/auth/login-form";

export const metadata = { title: "Sign In" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;

  return (
    <div className="grid min-h-[calc(100vh-5rem)] lg:grid-cols-2">
      <div className="hidden bg-blush lg:block" />
      <div className="flex items-center justify-center px-4 py-16 sm:px-6 lg:px-8">
        <div className="w-full max-w-sm">
          <h1 className="font-serif text-4xl italic text-foreground">Welcome Back</h1>
          <p className="mt-2 mb-8 text-muted-foreground">Sign in to continue shopping.</p>
          <LoginForm next={next ?? "/"} />
        </div>
      </div>
    </div>
  );
}
