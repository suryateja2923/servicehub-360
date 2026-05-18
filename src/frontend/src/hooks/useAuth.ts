import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useQueryClient } from "@tanstack/react-query";
import { useNavigate, useRouterState } from "@tanstack/react-router";

export function useAuth() {
  const {
    login,
    clear,
    isAuthenticated,
    isInitializing,
    isLoggingIn,
    identity,
  } = useInternetIdentity();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const routerState = useRouterState();

  const currentPath = routerState.location.pathname;

  const portalRole = currentPath.startsWith("/admin")
    ? "Admin"
    : currentPath.startsWith("/provider")
      ? "Provider"
      : currentPath.startsWith("/customer")
        ? "Customer"
        : null;

  const handleLogin = () => {
    login();
  };

  const handleLogout = () => {
    clear();
    queryClient.clear();
    navigate({ to: "/" });
  };

  return {
    isAuthenticated,
    isInitializing,
    isLoggingIn,
    identity,
    portalRole,
    currentPath,
    handleLogin,
    handleLogout,
  };
}
