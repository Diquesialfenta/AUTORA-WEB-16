import "./global.css";

import { Suspense, lazy } from "react";
import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "@/lib/LanguageContext";
import SiteLayout from "./components/site/SiteLayout";

const Index = lazy(() => import("./pages/Index"));
const Obras = lazy(() => import("./pages/Obras"));
const ObraDetalle = lazy(() => import("./pages/ObraDetalle"));
const Lectura = lazy(() => import("./pages/Lectura"));
const Audiolibros = lazy(() => import("./pages/Audiolibros"));
const Proximamente = lazy(() => import("./pages/Proximamente"));
const AdminObras = lazy(() => import("./pages/AdminObras"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

const App = () => (
  <LanguageProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Suspense fallback={<div className="container py-10 text-sm text-muted-foreground">Cargando…</div>}>
            <Routes>
              <Route element={<SiteLayout />}>
                <Route path="/" element={<Index />} />
                <Route path="/obras" element={<Obras />} />
                <Route path="/obras/:slug" element={<ObraDetalle />} />
                <Route path="/lectura" element={<Lectura />} />
                <Route path="/audiolibros" element={<Audiolibros />} />
                <Route path="/proximamente" element={<Proximamente />} />
                <Route path="/admin/obras" element={<AdminObras />} />
                {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                <Route path="*" element={<NotFound />} />
              </Route>
            </Routes>
          </Suspense>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </LanguageProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
