
import { useState } from "react";
import {
  LayoutDashboard,
  School,
  Package,
  ClipboardList,
  HandHeart,
  Truck,
  BarChart3,
  Settings,
  Search,
  Bell,
  Plus,
  ArrowUpRight,
  Clock3,
  CheckCircle2,
  AlertCircle,
  Menu,
  X,
  MapPin,
  CalendarDays,
  Users,
  BookOpen,
} from "lucide-react";

const navigation = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Schools", icon: School },
  { label: "Resources", icon: Package },
  { label: "Requests", icon: ClipboardList },
  { label: "Donations", icon: HandHeart },
  { label: "Distribution", icon: Truck },
  { label: "Reports", icon: BarChart3 },
];

const requests = [
  {
    id: "REQ-1001",
    school: "Government Higher Primary School",
    location: "Davanagere",
    resource: "School Benches",
    date: "02 Dec 2026",
    status: "Pending",
  },
  {
    id: "REQ-1002",
    school: "Government High School",
    location: "Harihar",
    resource: "Computers",
    date: "01 Dec 2026",
    status: "Approved",
  },
  {
    id: "REQ-1003",
    school: "Government Primary School",
    location: "Channagiri",
    resource: "Library Books",
    date: "30 Nov 2026",
    status: "In Progress",
  },
  {
    id: "REQ-1004",
    school: "Government Model School",
    location: "Jagalur",
    resource: "Science Equipment",
    date: "29 Nov 2026",
    status: "Pending",
  },
];

const stats = [
  {
    label: "Registered Schools",
    value: "248",
    change: "Across the district",
    icon: School,
    color: "blue",
  },
  {
    label: "Available Resources",
    value: "1,840",
    change: "Ready for allocation",
    icon: Package,
    color: "green",
  },
  {
    label: "Pending Requests",
    value: "36",
    change: "Awaiting approval",
    icon: Clock3,
    color: "orange",
  },
  {
    label: "Completed Distributions",
    value: "512",
    change: "Successfully delivered",
    icon: Truck,
    color: "purple",
  },
];

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");

  const filteredRequests = requests.filter((request) =>
    `${request.id} ${request.school} ${request.resource} ${request.location}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const pageDescriptions = {
    Dashboard: "Overview of school resources and activities.",
    Schools: "Manage registered government schools.",
    Resources: "View and manage available school resources.",
    Requests: "Track and manage school resource requests.",
    Donations: "Monitor donations and contributed resources.",
    Distribution: "Track resource allocation and delivery.",
    Reports: "View school resource reports and analytics.",
    Settings: "Manage application preferences.",
  };

  function changePage(page) {
    setActivePage(page);
    setMenuOpen(false);
  }

  return (
    <div className="app-layout">
      {menuOpen && (
        <button
          className="sidebar-overlay"
          aria-label="Close navigation"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-logo">
            <School size={25} />
          </div>
          <div className="brand-text">
            <h2>GSRSS</h2>
            <span>School Resource Support</span>
          </div>
          <button
            className="mobile-close"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <div className="sidebar-label">MAIN MENU</div>

        <nav className="sidebar-nav">
          {navigation.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                className={`nav-link ${
                  activePage === item.label ? "active" : ""
                }`}
                onClick={() => changePage(item.label)}
              >
                <Icon size={19} />
                <span>{item.label}</span>
                {item.label === "Requests" && (
                  <span className="nav-count">36</span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <button
            className={`nav-link ${
              activePage === "Settings" ? "active" : ""
            }`}
            onClick={() => changePage("Settings")}
          >
            <Settings size={19} />
            <span>Settings</span>
          </button>

          <div className="sidebar-help">
            <div className="help-icon">
              <BookOpen size={19} />
            </div>
            <strong>Need assistance?</strong>
            <p>Contact your system administrator for support.</p>
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="menu-toggle"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation"
            >
              <Menu size={22} />
            </button>
            <div>
              <div className="breadcrumb">GSRSS / {activePage}</div>
              <h1>{activePage}</h1>
            </div>
          </div>

          <div className="topbar-actions">
            <label className="search-box">
              <Search size={18} />
              <input
                type="search"
                placeholder="Search requests..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </label>

            <button className="notification-button" aria-label="Notifications">
              <Bell size={20} />
              <span className="notification-dot" />
            </button>

            <div className="profile">
              <div className="profile-avatar">AD</div>
              <div className="profile-info">
                <strong>Administrator</strong>
                <span>System Admin</span>
              </div>
            </div>
          </div>
        </header>

        <div className="page-content">
          <div className="welcome-row">
            <div>
              <p className="welcome-text">Welcome back, Administrator</p>
              <p className="page-description">
                {pageDescriptions[activePage]}
              </p>
            </div>
            <button
              className="primary-button"
              onClick={() => changePage("Requests")}
            >
              <Plus size={18} />
              New Request
            </button>
          </div>

          {activePage === "Dashboard" ? (
            <>
              <section className="stats-grid">
                {stats.map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <article className="stat-card" key={stat.label}>
                      <div className="stat-top">
                        <div className={`stat-icon ${stat.color}`}>
                          <Icon size={22} />
                        </div>
                        <span className="stat-menu">•••</span>
                      </div>
                      <p className="stat-label">{stat.label}</p>
                      <h2>{stat.value}</h2>
                      <div className="stat-change">
                        <ArrowUpRight size={15} />
                        <span>{stat.change}</span>
                      </div>
                    </article>
                  );
                })}
              </section>

              <section className="content-grid">
                <article className="panel activity-panel">
                  <div className="panel-heading">
                    <div>
                      <h2>Resource Overview</h2>
                      <p>Current resource management summary</p>
                    </div>
                    <span className="demo-label">Sample data</span>
                  </div>

                  <div className="overview-list">
                    <div className="overview-item">
                      <div className="overview-icon blue">
                        <School size={19} />
                      </div>
                      <div className="overview-details">
                        <strong>Registered Schools</strong>
                        <span>Schools in the system</span>
                      </div>
                      <b>248</b>
                    </div>

                    <div className="overview-item">
                      <div className="overview-icon green">
                        <Package size={19} />
                      </div>
                      <div className="overview-details">
                        <strong>Available Resources</strong>
                        <span>Resources ready for use</span>
                      </div>
                      <b>1,840</b>
                    </div>

                    <div className="overview-item">
                      <div className="overview-icon orange">
                        <ClipboardList size={19} />
                      </div>
                      <div className="overview-details">
                        <strong>Pending Requests</strong>
                        <span>Requests awaiting review</span>
                      </div>
                      <b>36</b>
                    </div>

                    <div className="overview-item">
                      <div className="overview-icon purple">
                        <Users size={19} />
                      </div>
                      <div className="overview-details">
                        <strong>Beneficiary Schools</strong>
                        <span>Schools receiving support</span>
                      </div>
                      <b>186</b>
                    </div>
                  </div>
                </article>

                <article className="panel quick-panel">
                  <div className="panel-heading">
                    <div>
                      <h2>Quick Actions</h2>
                      <p>Frequently used operations</p>
                    </div>
                  </div>

                  <button
                    className="quick-action"
                    onClick={() => changePage("Schools")}
                  >
                    <span className="quick-icon blue">
                      <School size={19} />
                    </span>
                    <span>
                      <strong>Manage Schools</strong>
                      <small>View registered schools</small>
                    </span>
                    <ArrowUpRight size={17} />
                  </button>

                  <button
                    className="quick-action"
                    onClick={() => changePage("Resources")}
                  >
                    <span className="quick-icon green">
                      <Package size={19} />
                    </span>
                    <span>
                      <strong>Manage Resources</strong>
                      <small>Check available resources</small>
                    </span>
                    <ArrowUpRight size={17} />
                  </button>

                  <button
                    className="quick-action"
                    onClick={() => changePage("Requests")}
                  >
                    <span className="quick-icon orange">
                      <ClipboardList size={19} />
                    </span>
                    <span>
                      <strong>Review Requests</strong>
                      <small>Check school requirements</small>
                    </span>
                    <ArrowUpRight size={17} />
                  </button>

                  <button
                    className="quick-action"
                    onClick={() => changePage("Reports")}
                  >
                    <span className="quick-icon purple">
                      <BarChart3 size={19} />
                    </span>
                    <span>
                      <strong>View Reports</strong>
                      <small>Explore resource reports</small>
                    </span>
                    <ArrowUpRight size={17} />
                  </button>
                </article>
              </section>
            </>
          ) : (
            <section className="panel section-placeholder">
              <div className="placeholder-icon">
                <ClipboardList size={30} />
              </div>
              <h2>{activePage}</h2>
              <p>
                The {activePage.toLowerCase()} module will be developed in the
                next frontend phase. This is a navigation preview; backend
                integration is not connected yet.
              </p>
              <button
                className="secondary-button"
                onClick={() => changePage("Dashboard")}
              >
                Back to Dashboard
              </button>
            </section>
          )}

          <section className="panel requests-panel">
            <div className="panel-heading requests-heading">
              <div>
                <h2>Recent Resource Requests</h2>
                <p>Latest requests submitted by government schools</p>
              </div>
              <button
                className="text-button"
                onClick={() => changePage("Requests")}
              >
                View all <ArrowUpRight size={16} />
              </button>
            </div>

            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>REQUEST ID</th>
                    <th>SCHOOL NAME</th>
                    <th>RESOURCE</th>
                    <th>DATE</th>
                    <th>STATUS</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRequests.map((request) => (
                    <tr key={request.id}>
                      <td className="request-id">{request.id}</td>
                      <td>
                        <div className="school-cell">
                          <strong>{request.school}</strong>
                          <span>
                            <MapPin size={12} />
                            {request.location}
                          </span>
                        </div>
                      </td>
                      <td>{request.resource}</td>
                      <td>
                        <span className="date-cell">
                          <CalendarDays size={14} />
                          {request.date}
                        </span>
                      </td>
                      <td>
                        <span
                          className={`status-badge ${request.status
                            .toLowerCase()
                            .replace(" ", "-")}`}
                        >
                          {request.status === "Pending" && (
                            <Clock3 size={13} />
                          )}
                          {request.status === "Approved" && (
                            <CheckCircle2 size={13} />
                          )}
                          {request.status === "In Progress" && (
                            <AlertCircle size={13} />
                          )}
                          {request.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                  {filteredRequests.length === 0 && (
                    <tr>
                      <td colSpan="5" className="empty-row">
                        No matching requests found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            <div className="table-footer">
              Showing {filteredRequests.length} of {requests.length} sample
              requests
            </div>
          </section>

          <footer className="app-footer">
            Government School Resource Support System
            <span>GSRSS • Frontend Development</span>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default App;
