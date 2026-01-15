import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <Layout>
      <div className="min-h-[70vh] flex items-center justify-center">
        <div className="text-center space-y-6 px-4">
          <h1 className="font-serif text-8xl text-primary">404</h1>
          <h2 className="font-serif text-3xl text-foreground">
            Lost in the Mountains?
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            The path you're looking for doesn't exist. But don't worry — 
            the best adventures often start with a wrong turn.
          </p>
          <Button asChild size="lg">
            <Link to="/">Return to Home</Link>
          </Button>
        </div>
      </div>
    </Layout>
  );
};

export default NotFound;
