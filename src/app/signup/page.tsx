import { SignupForm } from "@/components/auth/signup-form";

export const metadata = { title: "Create Account" };

export default function SignupPage() {
  return (
    <div className="grid min-h-[calc(100vh-5rem)] lg:grid-cols-2">
      <div className="hidden bg-secondary lg:block" />
      <div className="flex items-center justify-center px-4 py-16 sm:px-6 lg:px-8">
        <div className="w-full max-w-sm">
          <h1 className="font-serif text-4xl italic text-foreground">Create Account</h1>
          <p className="mt-2 mb-8 text-muted-foreground">
            Join for early access to new drops and sales.
          </p>
          <SignupForm />
        </div>
      </div>
    </div>
  );
}
