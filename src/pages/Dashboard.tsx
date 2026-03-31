import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import TimeRangeSelector from "@/components/TimeRangeSelector";
import PatientReport from "@/components/reports/PatientReport";
import AppointmentReport from "@/components/reports/AppointmentReport";
import FinancialReport from "@/components/reports/FinancialReport";
import PayrollReport from "@/components/reports/PayrollReport";
import ThemeToggle from "@/components/ThemeToggle";
import { ClinicDataProvider, useClinicData } from "@/hooks/useClinicData";
import { DateRange, TimeRange, getDateRange } from "@/lib/mockData";
import { generateFullReport, generateSectionPDF, PDFData } from "@/lib/pdfGenerator";
import { fetchPayroll } from "@/lib/api";
import { LogOut, Users, CalendarCheck, DollarSign, Banknote, Download, FileText } from "lucide-react";
import clinicLogo from "@/assets/clinic-logo.ico";

const DashboardContent = ({ dateRange, timeRangeType }: { dateRange: DateRange; timeRangeType: TimeRange }) => {
  const [activeTab, setActiveTab] = useState("patients");
  const [generating, setGenerating] = useState(false);
  const { patients, appointments, register, users } = useClinicData();

  const getPDFData = (): PDFData => ({ patients, appointments, register, users });

  const handleExportSection = async () => {
    setGenerating(true);
    try {
      await generateSectionPDF(activeTab, dateRange, timeRangeType, getPDFData());
    } finally {
      setGenerating(false);
    }
  };

  const handleExportAll = async () => {
    setGenerating(true);
    try {
      const month = dateRange.start.getMonth() + 1;
      const year = dateRange.start.getFullYear();
      const payroll = await fetchPayroll(month, year).catch(() => []);
      await generateFullReport(dateRange, timeRangeType, { ...getPDFData(), payroll });
    } finally {
      setGenerating(false);
    }
  };

  return (
    <>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" onClick={handleExportAll} disabled={generating}>
          <Download className="w-4 h-4 mr-1" />
          {generating ? "Generating..." : "Full Report PDF"}
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <div className="flex items-center justify-between flex-wrap gap-3">
          <TabsList className="bg-card border border-border">
            <TabsTrigger value="patients" className="gap-1.5 text-sm data-[state=active]:gradient-primary data-[state=active]:text-primary-foreground">
              <Users className="w-4 h-4" /> Patients
            </TabsTrigger>
            <TabsTrigger value="appointments" className="gap-1.5 text-sm data-[state=active]:gradient-primary data-[state=active]:text-primary-foreground">
              <CalendarCheck className="w-4 h-4" /> Appointments
            </TabsTrigger>
            <TabsTrigger value="financial" className="gap-1.5 text-sm data-[state=active]:gradient-primary data-[state=active]:text-primary-foreground">
              <DollarSign className="w-4 h-4" /> Financial
            </TabsTrigger>
            <TabsTrigger value="payroll" className="gap-1.5 text-sm data-[state=active]:gradient-primary data-[state=active]:text-primary-foreground">
              <Banknote className="w-4 h-4" /> Payroll
            </TabsTrigger>
          </TabsList>
          {activeTab !== "payroll" && (
            <Button variant="outline" size="sm" onClick={handleExportSection} disabled={generating}>
              <FileText className="w-4 h-4 mr-1" />
              Export {activeTab} PDF
            </Button>
          )}
        </div>

        <TabsContent value="patients" className="mt-6">
          <PatientReport dateRange={dateRange} />
        </TabsContent>
        <TabsContent value="appointments" className="mt-6">
          <AppointmentReport dateRange={dateRange} />
        </TabsContent>
        <TabsContent value="financial" className="mt-6">
          <FinancialReport dateRange={dateRange} timeRangeType={timeRangeType} />
        </TabsContent>
        <TabsContent value="payroll" className="mt-6">
          <PayrollReport dateRange={dateRange} />
        </TabsContent>
      </Tabs>
    </>
  );
};

const Dashboard = () => {
  const navigate = useNavigate();
  const [dateRange, setDateRange] = useState<DateRange>(getDateRange("monthly"));
  const [timeRangeType, setTimeRangeType] = useState<TimeRange>("monthly");

  useEffect(() => {
    const auth = localStorage.getItem("dunwell_auth");
    if (!auth) navigate("/");
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("dunwell_auth");
    navigate("/");
  };

  return (
    <ClinicDataProvider dateRange={dateRange}>
      <div className="min-h-screen bg-background">
        <header className="sticky top-0 z-50 border-b border-border bg-card/90 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src={clinicLogo} alt="Logo" className="w-10 h-10 rounded-lg" />
              <div>
                <h1 className="text-lg font-bold font-heading text-foreground leading-tight">Dunwell Youth Priority Clinic</h1>
                <p className="text-xs text-muted-foreground">Reports Dashboard</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <Button variant="ghost" size="sm" onClick={handleLogout}>
                <LogOut className="w-4 h-4 mr-1" />
                Logout
              </Button>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 py-6 space-y-6">
          <TimeRangeSelector onRangeChange={(range, type) => { setDateRange(range); setTimeRangeType(type); }} />
          <DashboardContent dateRange={dateRange} timeRangeType={timeRangeType} />
        </main>
      </div>
    </ClinicDataProvider>
  );
};

export default Dashboard;
