import { Component, Suspense, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import AppLayout from "./components/layout/layout";
import PageLoader from "./components/common/PageLoader";
import LoginPage from "./pages/LoginPage";
import SupervisorsPage from "./pages/Supervisors";
import AttendancePage from "./pages/Attendance";
import PromotionsPage from "./pages/Promotions";
import PaymentsPage from "./pages/Payments";
import GroupsPage from "./pages/Groups";
import ReportsPage from "./pages/Reports";
import { logout } from "./redux/authSlice";
import {
  DashboardPage,
  UsersPage,
  BusinessesPage,
  StaffPage,
  EventsPage,
  LiveTrackingPage,
  SettingsPage,
} from "./routes/lazyPages";

class PageErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: "" };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, message: error?.message || "Failed to load page." };
  }

  componentDidUpdate(prevProps) {
    if (prevProps.resetKey !== this.props.resetKey && this.state.hasError) {
      this.setState({ hasError: false, message: "" });
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="eh-card p-8 text-center">
          <p className="text-sm font-bold text-[#11121A]">Unable to render this page</p>
          <p className="text-xs text-[#7c8094] mt-1">{this.state.message}</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="eh-btn-primary mt-4 text-xs"
          >
            Reload page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

const PAGE_TITLES = {
  dashboard: "Dashboard",
  users: "Users",
  businesses: "Businesses",
  staff: "Staff",
  events: "Events",
  tracking: "Live Tracking",
  supervisors: "Supervisors",
  attendance: "Attendance",
  promotions: "Promotions",
  payments: "Payments",
  groups: "Group Management",
  reports: "Reports",
  settings: "Settings",
};

const ACTIVE_PAGE_KEY = "evantohub_active_page";

function readStoredPage() {
  try {
    const saved = localStorage.getItem(ACTIVE_PAGE_KEY);
    return saved && PAGE_TITLES[saved] ? saved : "dashboard";
  } catch {
    return "dashboard";
  }
}

export default function App() {
  const dispatch = useDispatch();
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const [activePage, setActivePageState] = useState(readStoredPage);
  const [selectedEvent, setSelectedEvent] = useState(null);

  const handleNavigate = (page) => {
    if (!PAGE_TITLES[page]) return;
    if (page !== "events") setSelectedEvent(null);
    setActivePageState(page);
    try {
      localStorage.setItem(ACTIVE_PAGE_KEY, page);
    } catch {
      // ignore storage errors
    }
  };

  const handleOpenEvent = (ev) => {
    setSelectedEvent(ev);
    handleNavigate("events");
  };

  const handleLogout = () => {
    dispatch(logout());
  };

  if (!isAuthenticated) {
    return <LoginPage />;
  }

  const renderPage = () => {
    switch (activePage) {
      case "dashboard":
        return (
          <DashboardPage
            onNavigate={handleNavigate}
            onOpenEvent={handleOpenEvent}
          />
        );
      case "users":
        return <UsersPage />;
      case "businesses":
        return <BusinessesPage />;
      case "staff":
        return <StaffPage />;
      case "events":
        return (
          <EventsPage
            initialSelectedEvent={selectedEvent}
            onClearInitialEvent={() => setSelectedEvent(null)}
          />
        );
      case "tracking":
        return <LiveTrackingPage />;
      case "supervisors":
        return <SupervisorsPage />;
      case "attendance":
        return <AttendancePage />;
      case "promotions":
        return <PromotionsPage />;
      case "payments":
        return <PaymentsPage />;
      case "groups":
        return <GroupsPage />;
      case "reports":
        return <ReportsPage />;
      case "settings":
        return <SettingsPage />;
      default:
        return <DashboardPage onNavigate={handleNavigate} />;
    }
  };

  return (
    <AppLayout
      activePage={activePage}
      onNavigate={handleNavigate}
      onLogout={handleLogout}
    >
      <PageErrorBoundary resetKey={activePage}>
        <Suspense fallback={<PageLoader label={`Loading ${PAGE_TITLES[activePage]}...`} />}>
          {renderPage()}
        </Suspense>
      </PageErrorBoundary>
    </AppLayout>
  );
}
