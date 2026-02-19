import { useUser } from "@clerk/clerk-react";

export function useUserRole() {
  const { user, isLoaded } = useUser();

  const role = user?.publicMetadata?.role || null;

  return {
    role,
    isLoading: !isLoaded,
  };
}
