"use client";

import { auth } from "@/lib/firebase";
import { useAuthState } from "react-firebase-hooks/auth";

export function UserName() {
  const [user, userLoading] = useAuthState(auth);
  return (
    <>{!userLoading && user ? `${user.displayName}` : "Movie Enthusiast"}</>
  );
}
