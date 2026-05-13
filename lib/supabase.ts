import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  "https://jsvrslcnwxrleasksvgg.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpzdnJzbGNud3hybGVhc2tzdmdnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg2ODU4NDEsImV4cCI6MjA5NDI2MTg0MX0.1zjEwwV_bvsTY_GvnHoxPg0AENd2_Bc_A0wKF-qszKM"
);