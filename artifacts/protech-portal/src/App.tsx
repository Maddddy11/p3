import { useEffect } from "react";
import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AuthProvider, useAuth } from "./lib/auth-context";
import { Layout } from "./components/layout";

// Pages
import Login from "./pages/login";
import ChangePassword from "./pages/change-password";
import JudgePortal from "./pages/judge/portal";
import AdminDashboard from "./pages/admin/dashboard";
import NotFound from "./pages/not-found";

// Global Fetch Interceptor to attach JWT to Orval generated hooks
const originalFetch = window.fetch;
window.fetch = async (input, init) => {
  let url = "";
  if (typeof input === "string") url = input;
  else if (input instanceof URL) url = input.toString();
  else url = input.url;

  if (url.includes("/api/")) {
    const token = localStorage.getItem("protech_token");
    if (token) {
      init = init || {};
      init.headers = {
        ...init.headers,
        Authorization: `Bearer ${token}`
      };
    }
  }
  return originalFetch(input, init);
};

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function ProtectedRoute({ component: Component, roleRequired }: { component: any, roleRequired?: string }) {
  const { user, isLoading, requiresPasswordChange } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (!isLoading) {
      if (!user) {
        setLocation("/login");
      } else if (requiresPasswordChange) {
        setLocation("/change-password");
      } else if (roleRequired && user.role !== roleRequired) {
        // Fallback routing if wrong role
        setLocation(user.role === "admin" ? "/admin" : "/judge");
      }
    }
  }, [user, isLoading, requiresPasswordChange, roleRequired, setLocation]);

  if (isLoading || !user) {
    return <div className="flex h-[80vh] items-center justify-center text-primary font-bold animate-pulse tracking-widest">INITIALIZING_SUBSYSTEMS...</div>;
  }

  return <Component />;
}

function RootRedirect() {
  const { user, isLoading } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (!isLoading) {
      if (!user) setLocation("/login");
      else setLocation(user.role === "admin" ? "/admin" : "/judge");
    }
  }, [user, isLoading, setLocation]);

  return <div className="flex h-[80vh] items-center justify-center text-primary font-bold animate-pulse tracking-widest">ROUTING...</div>;
}

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={RootRedirect} />
        <Route path="/login" component={Login} />
        
        {/* Protected Routes */}
        <Route path="/change-password">
          <ProtectedRoute component={ChangePassword} />
        </Route>
        
        <Route path="/judge">
          <ProtectedRoute component={JudgePortal} roleRequired="judge" />
        </Route>
        
        <Route path="/admin">
          <ProtectedRoute component={AdminDashboard} roleRequired="admin" />
        </Route>

        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
        <AuthProvider>
          <Router />
        </AuthProvider>
      </WouterRouter>
    </QueryClientProvider>
  );
}

export default App;
