import { AdminLayout } from "@/components/AdminLayout";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useAdminAllProviders,
  useAdminApproveProvider,
  useAdminDashboardStats,
  useAdminRejectProvider,
} from "@/hooks/useBackend";
import { ApprovalStatus } from "@/types";
import type { Principal } from "@icp-sdk/core/principal";
import { Navigate } from "@tanstack/react-router";
import {
  BookOpen,
  CheckCircle,
  Clock,
  ShieldCheck,
  Users,
  Wrench,
  XCircle,
} from "lucide-react";

export default function AdminPortal() {
  return <Navigate to="/admin/dashboard" replace />;
}
