"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { auth } from "@/lib/firebase";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuthState, useSignInWithGoogle } from "react-firebase-hooks/auth";
import { toast } from "sonner";

export default function Login() {
  const [currentUser] = useAuthState(auth);

  const [signInWithGoogle, user, loading, error] = useSignInWithGoogle(auth);
  const router = useRouter();

  useEffect(() => {
    if (error) {
      toast.error(error.message);
    }
  }, [error]);

  useEffect(() => {
    if (currentUser) {
      router.push("/");
      toast.success("Logged in successfully!");
    }
  }, [currentUser, router, user]);

  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center">
      <Card className="w-full max-w-sm">
        <div className="mx-auto">
          <div className="h-5 w-10"></div>
        </div>
        <CardHeader className="text-center">
          <CardTitle>Login to your account</CardTitle>
          <CardDescription>
            Login with your Google account to continue.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="w-full" onClick={() => signInWithGoogle()}>
            {loading && <Spinner />}
            Login with Google
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
