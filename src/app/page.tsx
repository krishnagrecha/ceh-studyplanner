"use client";

import { useAuth } from "@/hooks/useAuth";
import AuthForm from "@/components/auth/AuthForm";
import Dashboard from "@/components/dashboard/Dashboard";
import { Skeleton } from "@/components/ui/skeleton";
import { AuthProvider } from "@/context/AuthContext";

function AppContent() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-background p-4">
        <div className="w-full max-w-md space-y-6">
          <Skeleton className="h-12 w-full" />
          <div className="space-y-4">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
          </div>
          <Skeleton className="h-10 w-full" />
        </div>
      </div>
    );
  }

  return user ? <Dashboard user={user} /> : <AuthForm />;
}

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </main>
  );
}
