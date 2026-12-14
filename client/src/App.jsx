import { useEffect, useMemo, useState } from "react";
import AuthService from "./services/authService";
import { apiRequest } from "./services/apiClient";
import "./App.css";

const seedProperties = [
  {
    id: "demo-1",
    name: "The Olive House",
    address: "Westlands, Nairobi",
    type: "Apartment",
    bedrooms: 2,
    rent: 68000,
    status: "Occupied",
    tenant: "Amina Wanjiku",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=85",
  },
  {
    id: "demo-2",
    name: "Garden Court 04",
    address: "Kilimani, Nairobi",
    type: "Apartment",
    bedrooms: 3,
    rent: 92000,
    status: "Occupied",
    tenant: "Brian Otieno",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=85",
  },
  {
    id: "demo-3",
    name: "Muthaiga Gardens",
    address: "Muthaiga, Nairobi",
    type: "Townhouse",
    bedrooms: 4,
    rent: 145000,
    status: "Vacant",
    tenant: "Available now",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=800&q=85",
  },
  {
    id: "demo-4",
    name: "Studio at The Ivy",
    address: "Lavington, Nairobi",
    type: "Studio",
    bedrooms: 1,
    rent: 42000,
    status: "Occupied",
    tenant: "Wanjiru Kamau",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=85",
  },
];
const navGroups = [
  {
    title: "Workspace",
    items: [
      ["Overview", "⌂"],
      ["Properties", "▦"],
      ["Tenants", "♙"],
      ["Payments", "↗"],
    ],
  },
  {
    title: "Manage",
    items: [
      ["Maintenance", "⌁"],
      ["Reports", "▤"],
    ],
  },
];
const payments = [
  {
    initials: "AW",
    name: "Amina Wanjiku",
    property: "The Olive House",
    date: "Today, 9:42 am",
    amount: 68000,
    status: "Paid",
    color: "mint",
  },
  {
    initials: "BO",
    name: "Brian Otieno",
    property: "Garden Court 04",
    date: "Today, 8:16 am",
    amount: 92000,
    status: "Pending",
    color: "peach",
  },
  {
    initials: "WK",
    name: "Wanjiru Kamau",
    property: "Studio at The Ivy",
    date: "Yesterday",
    amount: 42000,
    status: "Paid",
    color: "blue",
  },
];
const bars = [38, 58, 46, 74, 52, 86, 64, 46, 72, 58, 92, 70];

function Icon({ name, size = 18 }) {
  const paths = {
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </>
    ),
    bell: (
      <>
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
        <path d="M10 21h4" />
      </>
    ),
    plus: <path d="M12 5v14M5 12h14" />,
    menu: <path d="M4 6h16M4 12h16M4 18h16" />,
    close: <path d="m18 6-12 12M6 6l12 12" />,
    chevron: <path d="m7 10 5 5 5-5" />,
    logout: (
      <>
        <path d="M10 17l5-5-5-5M15 12H3" />
        <path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6" />
      </>
    ),
    edit: <path d="m15 5 4 4M4 20l4-.8L19 8a2.1 2.1 0 0 0-3-3L5 16z" />,
    trash: <path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m4 4v6m6-6v6" />,
    filter: <path d="M4 7h16M7 12h10m-7 5h4" />,
    arrow: <path d="M7 17 17 7M7 7h10v10" />,
  };
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

const money = (amount) => `KSh ${Number(amount || 0).toLocaleString("en-KE")}`;

function PropertyTable({ properties, onEdit, onDelete }) {
  return (
    <div className="property-table-wrap">
      <table className="property-table">
        <thead>
          <tr>
            <th>PROPERTY</th>
            <th>TYPE</th>
            <th>MONTHLY RENT</th>
            <th>STATUS</th>
            <th>TENANT</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {properties.map((property) => (
            <tr key={property.id}>
              <td>
                <div className="property-cell">
                  <img src={property.image || seedProperties[0].image} alt="" />
                  <span>
                    <strong>{property.name}</strong>
                    <small>{property.address}</small>
                  </span>
                </div>
              </td>
              <td>
                {property.type}{" "}
                <span className="bedroom-count">· {property.bedrooms} bd</span>
              </td>
              <td className="rent-cell">{money(property.rent)}</td>
              <td>
                <span
                  className={`property-status ${property.status === "Occupied" ? "occupied" : "vacant"}`}
                >
                  <i></i>
                  {property.status}
                </span>
              </td>
              <td>{property.tenant}</td>
              <td>
                <div className="row-actions">
                  <button
                    type="button"
                    title="Edit property"
                    aria-label={`Edit ${property.name}`}
                    onClick={() => onEdit(property)}
                  >
                    <Icon name="edit" size={16} />
                  </button>
                  <button
                    type="button"
                    title="Delete property"
                    aria-label={`Delete ${property.name}`}
                    onClick={() => onDelete(property)}
                  >
                    <Icon name="trash" size={16} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {properties.length === 0 && (
        <div className="no-results">No properties match your search.</div>
      )}
    </div>
  );
}

function App() {
  const [activePage, setActivePage] = useState("Overview");
  const [properties, setProperties] = useState(() => {
    try {
      return (
        JSON.parse(localStorage.getItem("makazi-demo-properties")) ||
        seedProperties
      );
    } catch {
      return seedProperties;
    }
  });
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user") || "null");
    } catch {
      return null;
    }
  });
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All properties");
  const [editing, setEditing] = useState(null);
  const [propertyModal, setPropertyModal] = useState(false);
  const [authModal, setAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState("login");
  const [authError, setAuthError] = useState("");
  const [authBusy, setAuthBusy] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const [toast, setToast] = useState("");
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    localStorage.setItem("makazi-demo-properties", JSON.stringify(properties));
  }, [properties]);
  useEffect(() => {
    let mounted = true;
    if (!AuthService.isAuthenticated()) return undefined;
    Promise.all([AuthService.getProfile(), apiRequest("/properties")]).then(
      ([profile, response]) => {
        if (!mounted) return;
        if (profile.success) {
          setUser(profile.user);
          localStorage.setItem("user", JSON.stringify(profile.user));
        }
        if (response.success) {
          setProperties(response.properties);
          setConnected(true);
        }
      },
    );
    return () => {
      mounted = false;
    };
  }, []);
  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(""), 3000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const occupied = properties.filter(
    (property) => property.status === "Occupied",
  ).length;
  const monthlyRent = properties.reduce(
    (sum, property) => sum + Number(property.rent || 0),
    0,
  );
  const filteredProperties = useMemo(
    () =>
      properties.filter(
        (property) =>
          `${property.name} ${property.address} ${property.tenant}`
            .toLowerCase()
            .includes(search.toLowerCase()) &&
          (statusFilter === "All properties" ||
            property.status === statusFilter),
      ),
    [properties, search, statusFilter],
  );
  const todayLabel = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  })
    .format(new Date())
    .toUpperCase();

  async function saveProperty(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const property = {
      name: data.get("name").trim(),
      address: data.get("address").trim(),
      type: data.get("type"),
      bedrooms: Number(data.get("bedrooms")),
      rent: Number(data.get("rent")),
      status: data.get("status"),
      tenant: data.get("tenant").trim() || "Available now",
      image: data.get("image").trim() || seedProperties[0].image,
    };
    try {
      if (AuthService.isAuthenticated()) {
        const response = await apiRequest(
          editing ? `/properties/${editing.id}` : "/properties",
          { method: editing ? "PUT" : "POST", body: property },
        );
        if (!response.success) throw new Error(response.message);
        setProperties((items) =>
          editing
            ? items.map((item) =>
                item.id === editing.id ? response.property : item,
              )
            : [response.property, ...items],
        );
      } else
        setProperties((items) =>
          editing
            ? items.map((item) =>
                item.id === editing.id ? { ...property, id: editing.id } : item,
              )
            : [{ ...property, id: `demo-${Date.now()}` }, ...items],
        );
      setPropertyModal(false);
      setEditing(null);
      setToast(editing ? "Property updated" : "Property added");
    } catch (error) {
      setToast(error.message || "Could not save property");
    }
  }

  async function deleteProperty(property) {
    if (!window.confirm(`Remove ${property.name}?`)) return;
    if (AuthService.isAuthenticated() && !property.id.startsWith("demo-")) {
      const response = await apiRequest(`/properties/${property.id}`, {
        method: "DELETE",
      });
      if (!response.success) {
        setToast(response.message || "Could not remove property");
        return;
      }
    }
    setProperties((items) => items.filter((item) => item.id !== property.id));
    setToast("Property removed");
  }

  async function submitAuth(event) {
    event.preventDefault();
    setAuthBusy(true);
    setAuthError("");
    const data = new FormData(event.currentTarget);
    const result =
      authMode === "login"
        ? await AuthService.login(data.get("email"), data.get("password"))
        : await AuthService.signup(
            data.get("fullname"),
            data.get("email"),
            data.get("password"),
            data.get("confirmPassword"),
            "landlord",
            data.get("company"),
          );
    setAuthBusy(false);
    if (!result.success) {
      setAuthError(result.message);
      return;
    }
    setUser(result.user);
    localStorage.setItem("user", JSON.stringify(result.user));
    setAuthModal(false);
    setToast("Welcome to Makazi");
    const response = await apiRequest("/properties");
    if (response.success) {
      setProperties(response.properties);
      setConnected(true);
    }
  }

  async function logout() {
    await apiRequest("/auth/logout", { method: "POST" });
    AuthService.logout();
    localStorage.removeItem("user");
    setUser(null);
    setConnected(false);
    setProperties(seedProperties);
    setToast("Signed out successfully");
  }

  function openProperty(property = null) {
    setEditing(property);
    setPropertyModal(true);
  }
  const pageTitle = activePage === "Overview" ? "Good morning" : activePage;

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileNav ? "sidebar-open" : ""}`}>
        <a
          className="brand"
          href="#overview"
          onClick={() => setActivePage("Overview")}
        >
          <span className="brand-mark">m</span>
          <span className="brand-word">
            makazi<span>.</span>
          </span>
        </a>
        <div className="workspace-switcher">
          <span className="workspace-avatar">
            {(user?.company || "M").slice(0, 1).toUpperCase()}
          </span>
          <span className="workspace-copy">
            <strong>{user?.company || "My portfolio"}</strong>
            <small>Property manager</small>
          </span>
          <Icon name="chevron" size={15} />
        </div>
        <nav className="sidebar-nav" aria-label="Main navigation">
          {navGroups.map((group) => (
            <div className="nav-group" key={group.title}>
              <p>{group.title}</p>
              {group.items.map(([label, icon]) => (
                <button
                  key={label}
                  type="button"
                  className={`nav-item ${activePage === label ? "nav-active" : ""}`}
                  onClick={() => {
                    setActivePage(label);
                    setMobileNav(false);
                  }}
                >
                  <span className="nav-symbol">{icon}</span>
                  {label}
                  {label === "Maintenance" && (
                    <span className="nav-count">2</span>
                  )}
                </button>
              ))}
            </div>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="help-box">
            <span className="help-mark">?</span>
            <strong>Need a hand?</strong>
            <small>Visit our help centre</small>
            <button
              type="button"
              onClick={() => setToast("Help centre is coming soon")}
            >
              Get support <span>↗</span>
            </button>
          </div>
          {user ? (
            <button
              className="profile-row"
              type="button"
              onClick={logout}
              title="Sign out"
            >
              <span className="profile-avatar">
                {user.fullname
                  ?.split(" ")
                  .map((part) => part[0])
                  .slice(0, 2)
                  .join("") || "MK"}
              </span>
              <span className="profile-copy">
                <strong>{user.fullname}</strong>
                <small>{user.email}</small>
              </span>
              <Icon name="logout" size={17} />
            </button>
          ) : (
            <button
              className="profile-row"
              type="button"
              onClick={() => {
                setAuthMode("login");
                setAuthModal(true);
              }}
            >
              <span className="profile-avatar">MK</span>
              <span className="profile-copy">
                <strong>Demo account</strong>
                <small>Connect your portfolio</small>
              </span>
              <Icon name="arrow" size={17} />
            </button>
          )}
        </div>
      </aside>
      <main className="main-area">
        <header className="topbar">
          <button
            type="button"
            className="icon-button mobile-menu"
            onClick={() => setMobileNav((open) => !open)}
            aria-label="Toggle navigation"
          >
            <Icon name={mobileNav ? "close" : "menu"} />
          </button>
          <div className="breadcrumb">
            <span>Workspace</span>
            <span className="breadcrumb-slash">/</span>
            <strong>{activePage}</strong>
          </div>
          <div className="topbar-actions">
            <div className="connection-state">
              <span className={connected ? "online-dot" : "demo-dot"}></span>
              {connected ? "Connected" : "Demo mode"}
            </div>
            <button
              type="button"
              className="icon-button notification-button"
              aria-label="Notifications"
              onClick={() => setToast("You’re all caught up")}
            >
              <Icon name="bell" size={19} />
              <i></i>
            </button>
            <button
              type="button"
              className="topbar-avatar"
              onClick={() => (user ? logout() : setAuthModal(true))}
              aria-label={user ? "Sign out" : "Sign in"}
            >
              {user?.fullname?.slice(0, 1).toUpperCase() || "M"}
            </button>
          </div>
        </header>
        <div className="content-wrap">
          <section className="welcome-row">
            <div>
              <p className="eyebrow">
                {todayLabel} <span className="sun-dot">✳</span>
              </p>
              <h1>
                {pageTitle}
                {activePage === "Overview" && (
                  <>
                    , {user?.fullname?.split(" ")[0] || "there"}
                    <span className="heading-period">.</span>
                  </>
                )}
              </h1>
              <p className="welcome-subtitle">
                Here’s what’s happening across your properties today.
              </p>
            </div>
            <button
              type="button"
              className="button-primary"
              onClick={() => openProperty()}
            >
              <Icon name="plus" size={17} /> Add property
            </button>
          </section>
          {activePage === "Overview" || activePage === "Reports" ? (
            <>
              <section className="metrics-grid" aria-label="Portfolio summary">
                <article className="metric-card">
                  <div className="metric-top">
                    <span>Total properties</span>
                    <span className="metric-icon green">▦</span>
                  </div>
                  <div className="metric-number">
                    {properties.length}
                    <small> units</small>
                  </div>
                  <div className="metric-foot">
                    <span className="trend-up">↗ 2 this month</span>
                    <span>vs last month</span>
                  </div>
                </article>
                <article className="metric-card">
                  <div className="metric-top">
                    <span>Monthly rent</span>
                    <span className="metric-icon yellow">KSh</span>
                  </div>
                  <div className="metric-number currency-number">
                    {money(monthlyRent)}
                  </div>
                  <div className="metric-foot">
                    <span className="trend-up">↗ 8.2%</span>
                    <span>vs last month</span>
                  </div>
                </article>
                <article className="metric-card">
                  <div className="metric-top">
                    <span>Occupancy rate</span>
                    <span className="metric-icon blue">◉</span>
                  </div>
                  <div className="metric-number">
                    {properties.length
                      ? Math.round((occupied / properties.length) * 100)
                      : 0}
                    <small>%</small>
                  </div>
                  <div className="metric-foot">
                    <span className="trend-up">↗ 4.1%</span>
                    <span>vs last month</span>
                  </div>
                </article>
                <article className="metric-card">
                  <div className="metric-top">
                    <span>Rent collected</span>
                    <span className="metric-icon coral">↗</span>
                  </div>
                  <div className="metric-number currency-number">
                    {money(Math.round(monthlyRent * 0.76))}
                  </div>
                  <div className="collection-progress">
                    <span style={{ width: "76%" }}></span>
                  </div>
                  <div className="metric-foot">
                    <span>76% of this month</span>
                    <span>Due in 3 days</span>
                  </div>
                </article>
              </section>
              <section className="insights-grid">
                <article className="panel collection-panel">
                  <div className="panel-heading">
                    <div>
                      <h2>Rent collection</h2>
                      <p>Keep an eye on your income</p>
                    </div>
                    <select
                      aria-label="Select rent collection period"
                      className="period-select"
                      defaultValue="This year"
                    >
                      <option>This year</option>
                      <option>This month</option>
                      <option>This week</option>
                    </select>
                  </div>
                  <div className="chart-summary">
                    <strong>{money(Math.round(monthlyRent * 0.76))}</strong>
                    <span className="chart-change">↗ 8.2%</span>
                    <small>collected this month</small>
                  </div>
                  <div
                    className="bar-chart"
                    aria-label="Rent collected over the last 12 months"
                  >
                    {bars.map((height, index) => (
                      <div className="bar-slot" key={index}>
                        <span
                          className={index === 10 ? "bar bar-highlight" : "bar"}
                          style={{ height: `${height}%` }}
                          title={`${height}%`}
                        />
                      </div>
                    ))}
                  </div>
                  <div className="chart-labels">
                    <span>Jan</span>
                    <span>Mar</span>
                    <span>May</span>
                    <span>Jul</span>
                    <span>Sep</span>
                    <span>Nov</span>
                  </div>
                </article>
                <article className="panel occupancy-panel">
                  <div className="panel-heading">
                    <div>
                      <h2>Portfolio health</h2>
                      <p>Occupancy at a glance</p>
                    </div>
                    <button
                      type="button"
                      className="more-button"
                      aria-label="Portfolio details"
                      onClick={() => setActivePage("Properties")}
                    >
                      ↗
                    </button>
                  </div>
                  <div className="occupancy-content">
                    <div
                      className="donut"
                      style={{
                        "--occupancy": `${properties.length ? (occupied / properties.length) * 100 : 0}%`,
                      }}
                    >
                      <div>
                        <strong>
                          {properties.length
                            ? Math.round((occupied / properties.length) * 100)
                            : 0}
                          %
                        </strong>
                        <small>occupied</small>
                      </div>
                    </div>
                    <div className="occupancy-legend">
                      <div>
                        <i className="legend-occupied"></i>
                        <span>Occupied</span>
                        <strong>{occupied}</strong>
                      </div>
                      <div>
                        <i className="legend-vacant"></i>
                        <span>Vacant</span>
                        <strong>{properties.length - occupied}</strong>
                      </div>
                      <div>
                        <i className="legend-maintenance"></i>
                        <span>In maintenance</span>
                        <strong>0</strong>
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="text-link"
                    onClick={() => {
                      setStatusFilter("Vacant");
                      setActivePage("Properties");
                    }}
                  >
                    View vacant properties <span>→</span>
                  </button>
                </article>
              </section>
              <section className="panel properties-panel">
                <div className="panel-heading section-heading">
                  <div>
                    <h2>Recent properties</h2>
                    <p>Your portfolio, all in one place</p>
                  </div>
                  <button
                    type="button"
                    className="text-link"
                    onClick={() => setActivePage("Properties")}
                  >
                    View all <span>→</span>
                  </button>
                </div>
                <PropertyTable
                  properties={properties.slice(0, 4)}
                  onEdit={openProperty}
                  onDelete={deleteProperty}
                />
              </section>
              <section className="panel payments-panel">
                <div className="panel-heading section-heading">
                  <div>
                    <h2>Recent payments</h2>
                    <p>Latest activity from your tenants</p>
                  </div>
                  <button
                    type="button"
                    className="text-link"
                    onClick={() => setActivePage("Payments")}
                  >
                    All payments <span>→</span>
                  </button>
                </div>
                <div className="payment-list">
                  {payments.map((payment) => (
                    <div className="payment-row" key={payment.name}>
                      <span className={`tenant-avatar ${payment.color}`}>
                        {payment.initials}
                      </span>
                      <span className="payment-person">
                        <strong>{payment.name}</strong>
                        <small>
                          {payment.property} · {payment.date}
                        </small>
                      </span>
                      <span
                        className={`payment-status status-${payment.status.toLowerCase()}`}
                      >
                        {payment.status}
                      </span>
                      <strong className="payment-amount">
                        {money(payment.amount)}
                      </strong>
                    </div>
                  ))}
                </div>
              </section>
            </>
          ) : activePage === "Properties" ? (
            <section className="panel properties-panel all-properties">
              <div className="panel-heading section-heading">
                <div>
                  <h2>Your properties</h2>
                  <p>{properties.length} homes in your portfolio</p>
                </div>
                <div className="table-controls">
                  <label className="search-box">
                    <Icon name="search" size={16} />
                    <input
                      value={search}
                      onChange={(event) => setSearch(event.target.value)}
                      placeholder="Search properties"
                    />
                  </label>
                  <label className="filter-select">
                    <Icon name="filter" size={16} />
                    <select
                      value={statusFilter}
                      onChange={(event) => setStatusFilter(event.target.value)}
                      aria-label="Filter by property status"
                    >
                      <option>All properties</option>
                      <option>Occupied</option>
                      <option>Vacant</option>
                    </select>
                  </label>
                </div>
              </div>
              <PropertyTable
                properties={filteredProperties}
                onEdit={openProperty}
                onDelete={deleteProperty}
              />
            </section>
          ) : activePage === "Tenants" ? (
            <section className="panel properties-panel all-properties">
              <div className="panel-heading section-heading">
                <div>
                  <h2>Your tenants</h2>
                  <p>Residents across your portfolio</p>
                </div>
              </div>
              <div className="tenant-directory">
                {properties
                  .filter((property) => property.status === "Occupied")
                  .map((property, index) => (
                    <article className="tenant-card" key={property.id}>
                      <span
                        className={`tenant-avatar ${["mint", "peach", "blue"][index % 3]}`}
                      >
                        {property.tenant
                          .split(" ")
                          .map((part) => part[0])
                          .slice(0, 2)
                          .join("")}
                      </span>
                      <div>
                        <strong>{property.tenant}</strong>
                        <span>{property.name}</span>
                        <small>{property.address}</small>
                      </div>
                      <strong className="tenant-rent">
                        {money(property.rent)}
                        <small> / month</small>
                      </strong>
                    </article>
                  ))}
              </div>
            </section>
          ) : activePage === "Payments" ? (
            <section className="panel properties-panel all-properties">
              <div className="panel-heading section-heading">
                <div>
                  <h2>Rent payments</h2>
                  <p>Track incoming rent across your portfolio</p>
                </div>
              </div>
              <div className="payment-list payments-page-list">
                {payments.map((payment) => (
                  <div className="payment-row" key={payment.name}>
                    <span className={`tenant-avatar ${payment.color}`}>
                      {payment.initials}
                    </span>
                    <span className="payment-person">
                      <strong>{payment.name}</strong>
                      <small>
                        {payment.property} · {payment.date}
                      </small>
                    </span>
                    <span
                      className={`payment-status status-${payment.status.toLowerCase()}`}
                    >
                      {payment.status}
                    </span>
                    <strong className="payment-amount">
                      {money(payment.amount)}
                    </strong>
                  </div>
                ))}
              </div>
            </section>
          ) : (
            <section className="panel empty-panel">
              <span className="empty-illustration">⌁</span>
              <h2>Maintenance, made manageable</h2>
              <p>
                Keep repairs and requests organized. Your maintenance workspace
                is ready to set up.
              </p>
              <button
                type="button"
                className="button-primary"
                onClick={() => setToast("Maintenance requests are coming soon")}
              >
                Create a request <Icon name="plus" size={16} />
              </button>
            </section>
          )}
          +{" "}
          <footer className="app-footer">
            <span>© 2026 Makazi Technologies</span>
            <span>
              <i className={connected ? "online-dot" : "demo-dot"}></i>
              {connected ? "Live portfolio" : "Demo data"}
            </span>
          </footer>
          +{" "}
        </div>
        +{" "}
      </main>
      +{" "}
      {propertyModal && (
        <div
          className="modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setPropertyModal(false);
              setEditing(null);
            }
          }}
        >
          <section
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="property-form-title"
          >
            <div className="modal-heading">
              <div>
                <p className="eyebrow">YOUR PORTFOLIO</p>
                <h2 id="property-form-title">
                  {editing ? "Edit property" : "Add a property"}
                </h2>
              </div>
              <button
                type="button"
                className="icon-button"
                aria-label="Close"
                onClick={() => {
                  setPropertyModal(false);
                  setEditing(null);
                }}
              >
                <Icon name="close" />
              </button>
            </div>
            <form className="property-form" onSubmit={saveProperty}>
              <label>
                Property name
                <input
                  name="name"
                  placeholder="e.g. The Olive House"
                  defaultValue={editing?.name}
                  required
                />
              </label>
              <label>
                Location
                <input
                  name="address"
                  placeholder="Neighbourhood, city"
                  defaultValue={editing?.address}
                  required
                />
              </label>
              <div className="form-two">
                <label>
                  Property type
                  <select
                    name="type"
                    defaultValue={editing?.type || "Apartment"}
                  >
                    <option>Apartment</option>
                    <option>Townhouse</option>
                    <option>Studio</option>
                    <option>Detached house</option>
                  </select>
                </label>
                <label>
                  Bedrooms
                  <input
                    name="bedrooms"
                    type="number"
                    min="0"
                    defaultValue={editing?.bedrooms ?? 2}
                    required
                  />
                </label>
              </div>
              <div className="form-two">
                <label>
                  Monthly rent (KSh)
                  <input
                    name="rent"
                    type="number"
                    min="0"
                    defaultValue={editing?.rent}
                    required
                  />
                </label>
                <label>
                  Occupancy
                  <select
                    name="status"
                    defaultValue={editing?.status || "Vacant"}
                  >
                    <option>Vacant</option>
                    <option>Occupied</option>
                  </select>
                </label>
              </div>
              <label>
                Tenant name <span className="optional-label">(optional)</span>
                <input
                  name="tenant"
                  placeholder="Leave blank if vacant"
                  defaultValue={
                    editing?.tenant === "Available now" ? "" : editing?.tenant
                  }
                />
              </label>
              <label>
                Photo URL <span className="optional-label">(optional)</span>
                <input
                  name="image"
                  type="url"
                  placeholder="https://..."
                  defaultValue={editing?.image}
                />
              </label>
              <button className="button-primary form-submit" type="submit">
                {editing ? "Save changes" : "Add property"}
              </button>
            </form>
          </section>
        </div>
      )}
      +{" "}
      {authModal && (
        <div
          className="modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setAuthModal(false);
          }}
        >
          <section
            className="modal auth-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="auth-title"
          >
            <div className="modal-heading">
              <div>
                <p className="eyebrow">MAKAZI ACCOUNT</p>
                <h2 id="auth-title">
                  {authMode === "login"
                    ? "Welcome back"
                    : "Create your account"}
                </h2>
              </div>
              <button
                type="button"
                className="icon-button"
                aria-label="Close"
                onClick={() => setAuthModal(false)}
              >
                <Icon name="close" />
              </button>
            </div>
            <form className="property-form" onSubmit={submitAuth}>
              {authMode === "signup" && (
                <>
                  <label>
                    Your name
                    <input name="fullname" autoComplete="name" required />
                  </label>
                  <label>
                    Company name
                    <input name="company" required />
                  </label>
                </>
              )}
              <label>
                Email address
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                />
              </label>
              <label>
                Password
                <input
                  name="password"
                  type="password"
                  autoComplete={
                    authMode === "login" ? "current-password" : "new-password"
                  }
                  minLength="6"
                  required
                />
              </label>
              {authMode === "signup" && (
                <label>
                  Confirm password
                  <input
                    name="confirmPassword"
                    type="password"
                    autoComplete="new-password"
                    minLength="6"
                    required
                  />
                </label>
              )}
              {authError && (
                <p className="form-error" role="alert">
                  {authError}
                </p>
              )}
              <button
                className="button-primary form-submit"
                type="submit"
                disabled={authBusy}
              >
                {authBusy
                  ? "Please wait…"
                  : authMode === "login"
                    ? "Sign in"
                    : "Create account"}
              </button>
            </form>
            <p className="auth-switch">
              {authMode === "login"
                ? "New to Makazi?"
                : "Already have an account?"}{" "}
              <button
                type="button"
                onClick={() => {
                  setAuthMode(authMode === "login" ? "signup" : "login");
                  setAuthError("");
                }}
              >
                {authMode === "login" ? "Create an account" : "Sign in"}
              </button>
            </p>
          </section>
        </div>
      )}
      +{" "}
      {toast && (
        <div className="toast-message" role="status">
          {toast}
        </div>
      )}
    </div>
  );
}

export default App;
