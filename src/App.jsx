import React, { useMemo, useState } from "react";
import "./styles.css";

const NAV = [
  { id: "overview", label: "Owner overview", group: "Reports" },
  { id: "sales", label: "Sales & revenue", group: "Reports" },
  { id: "marketing", label: "Marketing & email", group: "Reports" },
  { id: "operations", label: "Operations", group: "Reports" },
  { id: "customers", label: "Customers & collections", group: "Reports" },
  { id: "sustainability", label: "Sustainability", group: "Reports" },
  { id: "assistant", label: "Ask ARQ", group: "AI workspace" },
  { id: "blueprint", label: "Your platform", group: "About" },
  { id: "contact", label: "Contact ARQ", group: "About" },
];

const reports = {
  overview: {
    eyebrow: "Owner's morning view",
    title: "Good morning. Here is what needs attention.",
    description:
      "A clear summary across sales, orders, production and collections.",
  },
  sales: {
    eyebrow: "Commercial performance",
    title: "Sales & revenue",
    description:
      "Track revenue, volume, product mix and regions from the same view.",
  },
  marketing: {
    eyebrow: "Customer engagement",
    title: "Marketing & email",
    description:
      "See which campaigns are opened, clicked and converted into enquiries.",
  },
  operations: {
    eyebrow: "Plant and dispatch",
    title: "Operations",
    description:
      "Monitor production, quality, order readiness and delivery risk.",
  },
  customers: {
    eyebrow: "Accounts",
    title: "Customers & collections",
    description:
      "Understand customer health, outstanding amounts and follow-up priorities.",
  },
  sustainability: {
    eyebrow: "Responsible growth",
    title: "Sustainability",
    description:
      "Bring recycled fibre, resource use and environmental indicators into one report.",
  },
};

function Icon({ name }) {
  const paths = {
    overview: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </>
    ),
    sales: (
      <>
        <path d="M4 19V9" />
        <path d="M10 19V5" />
        <path d="M16 19v-7" />
        <path d="M22 19H2" />
      </>
    ),
    marketing: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    operations: (
      <>
        <path d="M4 20V9l5 3V7l5 3V4h6v16Z" />
        <path d="M8 20v-3h3v3M15 14h2" />
      </>
    ),
    customers: (
      <>
        <circle cx="8" cy="8" r="3" />
        <circle cx="17" cy="9" r="2.5" />
        <path d="M2.5 20c.4-4 2.2-6 5.5-6s5.1 2 5.5 6M14 15c3.8-.5 6 1.2 6.5 5" />
      </>
    ),
    sustainability: (
      <>
        <path d="M19 3C11 4 5 8 5 14c0 4 3 7 7 7 6 0 8-7 7-18Z" />
        <path d="M5 20c3-5 7-8 12-11" />
      </>
    ),
    assistant: (
      <>
        <path d="M5 4h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-5 3v-5a2 2 0 0 1-1-2V6a2 2 0 0 1 2-2Z" />
        <path d="M8 9h8M8 13h5" />
      </>
    ),
    blueprint: (
      <>
        <path d="M4 5h16v14H4Z" />
        <path d="M8 9h8M8 13h5" />
      </>
    ),
    contact: (
      <>
        <path d="M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" />
        <path d="m4 7 8 6 8-6" />
      </>
    ),
    chevron: <path d="m9 18 6-6-6-6" />,
    download: (
      <>
        <path d="M12 3v12" />
        <path d="m7 10 5 5 5-5" />
        <path d="M4 21h16" />
      </>
    ),
    menu: (
      <>
        <path d="M4 7h16M4 12h16M4 17h16" />
      </>
    ),
  };
  return (
    <svg
      className="icon"
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

function Sidebar({ active, setActive, open, setOpen }) {
  const groups = [...new Set(NAV.map((item) => item.group))];
  return (
    <aside className={`sidebar ${open ? "open" : ""}`}>
      <div className="brand-lockup">
        <div className="powered-by">Insights platform by</div>
        <img
          className="arq-logo"
          src="/assets/arq-one-logo.png"
          alt="ARQ One AI Labs"
        />
      </div>
      <nav aria-label="Main navigation">
        {groups.map((group) => (
          <div className="nav-group" key={group}>
            <div className="nav-heading">{group}</div>
            {NAV.filter((item) => item.group === group).map((item) => (
              <button
                key={item.id}
                className={`nav-item ${active === item.id ? "active" : ""}`}
                onClick={() => {
                  setActive(item.id);
                  setOpen(false);
                }}
              >
                <Icon name={item.id} />
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        ))}
      </nav>
      <div className="sidebar-note">
        <span className="demo-dot" />
        <div>
          <strong>Prototype mode</strong>
          <small>Illustrative data only</small>
        </div>
      </div>
    </aside>
  );
}

function Topbar({ active, period, setPeriod, plant, setPlant, setMenuOpen }) {
  const current = NAV.find((item) => item.id === active)?.label;
  return (
    <header className="topbar">
      <button
        className="mobile-menu"
        onClick={() => setMenuOpen(true)}
        aria-label="Open menu"
      >
        <Icon name="menu" />
      </button>
      <div className="crumb">
        <span>ARQ Insight</span>
        <Icon name="chevron" />
        <strong>{current}</strong>
      </div>
      <div className="topbar-actions">
        <label>
          <span>Location</span>
          <select value={plant} onChange={(e) => setPlant(e.target.value)}>
            <option>All locations</option>
            <option>Plant A</option>
            <option>Plant B</option>
            <option>Warehouse North</option>
            <option>Warehouse South</option>
          </select>
        </label>
        <label>
          <span>Period</span>
          <select value={period} onChange={(e) => setPeriod(e.target.value)}>
            <option>Last 30 days</option>
            <option>This quarter</option>
            <option>Year to date</option>
          </select>
        </label>
        <div className="avatar" title="Demo owner profile">
          AP
        </div>
      </div>
    </header>
  );
}

function ReportIntro({ report, onExport }) {
  return (
    <div className="report-intro">
      <div>
        <div className="eyebrow">{report.eyebrow}</div>
        <h1>{report.title}</h1>
        <p>{report.description}</p>
      </div>
      <button className="secondary-button" onClick={onExport}>
        <Icon name="download" />
        Export report
      </button>
    </div>
  );
}

function Sparkline({ values, color = "#0c4b83" }) {
  const min = Math.min(...values),
    max = Math.max(...values);
  const points = values
    .map(
      (value, index) =>
        `${3 + (index / (values.length - 1)) * 94},${30 - ((value - min) / Math.max(max - min, 1)) * 25}`,
    )
    .join(" ");
  return (
    <svg
      className="sparkline"
      viewBox="0 0 100 34"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function KpiCard({ label, value, change, note, trend, tone = "blue" }) {
  return (
    <article className="kpi-card">
      <div className="kpi-label">{label}</div>
      <div className="kpi-row">
        <strong>{value}</strong>
        {change && <span className={`change ${tone}`}>{change}</span>}
      </div>
      {trend && (
        <Sparkline
          values={trend}
          color={
            tone === "green"
              ? "#168a62"
              : tone === "orange"
                ? "#d96b2b"
                : "#0c4b83"
          }
        />
      )}
      <small>{note}</small>
    </article>
  );
}
function Panel({ title, subtitle, action, children, className = "" }) {
  return (
    <section className={`panel ${className}`}>
      <div className="panel-head">
        <div>
          <h2>{title}</h2>
          {subtitle && <p>{subtitle}</p>}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}
function Status({ tone, children }) {
  return (
    <span className={`status ${tone}`}>
      <i />
      {children}
    </span>
  );
}

function BarChart({ values, labels, unit = "", accent = false }) {
  const max = Math.max(...values);
  return (
    <div
      className="bar-chart"
      role="img"
      aria-label={`Chart: ${labels.map((label, i) => `${label} ${values[i]}${unit}`).join(", ")}`}
    >
      {values.map((value, index) => (
        <div className="bar-column" key={labels[index]}>
          <div className="bar-value">
            {value}
            {unit}
          </div>
          <div className="bar-track">
            <div
              className={`bar ${accent && index === values.length - 1 ? "accent" : ""}`}
              style={{ height: `${Math.max(12, (value / max) * 100)}%` }}
            />
          </div>
          <div className="bar-label">{labels[index]}</div>
        </div>
      ))}
    </div>
  );
}

function Donut({ value, label, sublabel, color = "#0c4b83" }) {
  return (
    <div className="donut-wrap">
      <div
        className="donut"
        style={{
          background: `conic-gradient(${color} ${value * 3.6}deg, #edf1f4 0)`,
        }}
      >
        <div>
          <strong>{value}%</strong>
          <small>{label}</small>
        </div>
      </div>
      {sublabel && <p>{sublabel}</p>}
    </div>
  );
}

function Overview({ setActive, onExport }) {
  const attention = [
    {
      tone: "red",
      label: "Dispatch risk",
      title: "2 export orders may miss their promise date",
      detail: "One QA hold and one production shortage need decisions today.",
      action: "Review operations",
      target: "operations",
    },
    {
      tone: "amber",
      label: "Collections",
      title: "₹18.4L crosses 45 days this week",
      detail: "Seven accounts need owner-approved follow-up.",
      action: "Review accounts",
      target: "customers",
    },
    {
      tone: "blue",
      label: "Campaign",
      title: "Tissue enquiry campaign is outperforming",
      detail: "Reply rate is 2.1× the recent campaign average.",
      action: "See email report",
      target: "marketing",
    },
  ];
  return (
    <>
      <ReportIntro report={reports.overview} onExport={onExport} />
      <div className="demo-banner">
        <strong>Demonstration environment</strong>
        <span>
          Every figure on this screen is sample data. No client systems or
          live information are connected.
        </span>
      </div>
      <div className="kpi-grid four">
        <KpiCard
          label="Net sales"
          value="₹3.84 Cr"
          change="+8.4%"
          note="vs previous 30 days"
          trend={[38, 42, 41, 49, 47, 55, 61]}
          tone="green"
        />
        <KpiCard
          label="Gross margin"
          value="18.6%"
          change="+1.2 pts"
          note="illustrative blended margin"
          trend={[14, 15, 15, 16, 17, 18, 18.6]}
        />
        <KpiCard
          label="Dispatched volume"
          value="2,940 MT"
          change="+6.1%"
          note="manufacturing and trading"
          trend={[29, 34, 31, 38, 42, 40, 46]}
        />
        <KpiCard
          label="On-time delivery"
          value="92%"
          change="Target 95%"
          note="38 of 41 orders on time"
          trend={[88, 91, 90, 93, 95, 91, 92]}
          tone="orange"
        />
      </div>
      <div className="dashboard-grid wide-left">
        <Panel
          title="What needs your attention"
          subtitle="Prioritised across the business"
        >
          <div className="attention-list">
            {attention.map((item) => (
              <div className="attention-item" key={item.title}>
                <div className={`attention-mark ${item.tone}`} />
                <div className="attention-copy">
                  <Status tone={item.tone}>{item.label}</Status>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </div>
                <button onClick={() => setActive(item.target)}>
                  {item.action}
                  <Icon name="chevron" />
                </button>
              </div>
            ))}
          </div>
        </Panel>
        <Panel
          title="Today at a glance"
          subtitle="Illustrative operating position"
        >
          <div className="mini-metrics">
            <div>
              <strong>41</strong>
              <span>Open orders</span>
            </div>
            <div>
              <strong>8</strong>
              <span>Dispatches today</span>
            </div>
            <div>
              <strong>3</strong>
              <span>Quality holds</span>
            </div>
            <div>
              <strong>₹64.2L</strong>
              <span>Total outstanding</span>
            </div>
          </div>
          <button
            className="assistant-cta"
            onClick={() => setActive("assistant")}
          >
            <span className="ai-orb">AI</span>
            <div>
              <strong>Ask the morning brief</strong>
              <small>“What should I look at first today?”</small>
            </div>
            <Icon name="chevron" />
          </button>
        </Panel>
      </div>
      <Panel
        title="Revenue and dispatch trend"
        subtitle="Last six months, sample view"
        className="full-panel"
      >
        <div className="chart-summary">
          <div>
            <span>Revenue</span>
            <strong>₹21.8 Cr</strong>
            <small>Six-month total</small>
          </div>
          <div>
            <span>Dispatched</span>
            <strong>16,420 MT</strong>
            <small>Six-month total</small>
          </div>
        </div>
        <BarChart
          values={[2.8, 3.1, 3.3, 3.4, 3.6, 3.84]}
          labels={["Jun", "Jul", "Aug", "Sep", "Oct", "Nov"]}
          accent
        />
      </Panel>
    </>
  );
}

function Sales({ onExport }) {
  const mix = [
    { name: "MG Kraft", share: 34, color: "#0c4b83" },
    { name: "Tissue", share: 29, color: "#12a6a2" },
    { name: "Poster", share: 19, color: "#f08a32" },
    { name: "Trading grades", share: 18, color: "#9ab6c9" },
  ];
  return (
    <>
      <ReportIntro report={reports.sales} onExport={onExport} />
      <div className="kpi-grid four">
        <KpiCard
          label="Net sales"
          value="₹3.84 Cr"
          change="+8.4%"
          note="sample month"
          trend={[31, 34, 36, 33, 39, 44, 48]}
          tone="green"
        />
        <KpiCard
          label="Order volume"
          value="3,180 MT"
          change="+5.7%"
          note="new orders received"
          trend={[36, 37, 40, 42, 40, 45, 47]}
        />
        <KpiCard
          label="Average realisation"
          value="₹12,075/MT"
          change="+2.3%"
          note="across all grades"
          trend={[11, 11.3, 11.5, 11.4, 11.8, 12, 12.1]}
        />
        <KpiCard
          label="Open pipeline"
          value="₹2.26 Cr"
          change="31 enquiries"
          note="weighted value ₹1.42 Cr"
          trend={[19, 22, 21, 24, 27, 29, 31]}
          tone="orange"
        />
      </div>
      <div className="dashboard-grid equal">
        <Panel title="Monthly revenue" subtitle="₹ crore, illustrative">
          <BarChart
            values={[2.8, 3.1, 3.3, 3.4, 3.6, 3.84]}
            labels={["Jun", "Jul", "Aug", "Sep", "Oct", "Nov"]}
            accent
          />
        </Panel>
        <Panel title="Product mix" subtitle="Share of net sales">
          <div className="mix-layout">
            <div
              className="segmented-donut"
              style={{
                background: `conic-gradient(#0c4b83 0 34%, #12a6a2 34% 63%, #f08a32 63% 82%, #9ab6c9 82%)`,
              }}
            >
              <div>
                <strong>₹3.84 Cr</strong>
                <span>Total</span>
              </div>
            </div>
            <div className="legend">
              {mix.map((x) => (
                <div key={x.name}>
                  <i style={{ background: x.color }} />
                  <span>{x.name}</span>
                  <strong>{x.share}%</strong>
                </div>
              ))}
            </div>
          </div>
        </Panel>
      </div>
      <div className="dashboard-grid wide-left">
        <Panel
          title="Sales by market"
          subtitle="Domestic and export performance"
        >
          <div className="market-list">
            <div>
              <span>West India</span>
              <div>
                <i style={{ width: "82%" }} />
              </div>
              <strong>₹1.46 Cr</strong>
            </div>
            <div>
              <span>North India</span>
              <div>
                <i style={{ width: "64%" }} />
              </div>
              <strong>₹1.12 Cr</strong>
            </div>
            <div>
              <span>Exports</span>
              <div>
                <i style={{ width: "52%" }} />
              </div>
              <strong>₹0.92 Cr</strong>
            </div>
            <div>
              <span>Other domestic</span>
              <div>
                <i style={{ width: "24%" }} />
              </div>
              <strong>₹0.34 Cr</strong>
            </div>
          </div>
        </Panel>
        <Panel title="Pipeline movement" subtitle="Current enquiry stages">
          <div className="funnel">
            <div style={{ width: "100%" }}>
              <span>31 enquiries</span>
              <strong>₹2.26 Cr</strong>
            </div>
            <div style={{ width: "82%" }}>
              <span>18 qualified</span>
              <strong>₹1.72 Cr</strong>
            </div>
            <div style={{ width: "62%" }}>
              <span>11 quoted</span>
              <strong>₹1.18 Cr</strong>
            </div>
            <div style={{ width: "41%" }}>
              <span>6 likely</span>
              <strong>₹0.74 Cr</strong>
            </div>
          </div>
        </Panel>
      </div>
      <Panel title="Top orders this month" subtitle="Sample order register">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Customer</th>
                <th>Product</th>
                <th>Market</th>
                <th>Quantity</th>
                <th>Value</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Emirates Trading</td>
                <td>Soft tissue 17 GSM</td>
                <td>Export</td>
                <td>160 MT</td>
                <td>₹24.6L</td>
                <td>
                  <Status tone="green">Confirmed</Status>
                </td>
              </tr>
              <tr>
                <td>Horizon Foods</td>
                <td>MG Kraft 80</td>
                <td>West India</td>
                <td>132 MT</td>
                <td>₹18.2L</td>
                <td>
                  <Status tone="blue">In production</Status>
                </td>
              </tr>
              <tr>
                <td>Northstar Paper</td>
                <td>MG Poster 90</td>
                <td>North India</td>
                <td>118 MT</td>
                <td>₹16.8L</td>
                <td>
                  <Status tone="amber">Awaiting PO</Status>
                </td>
              </tr>
              <tr>
                <td>Coastal Consumer</td>
                <td>Brown tissue 22</td>
                <td>South India</td>
                <td>96 MT</td>
                <td>₹13.1L</td>
                <td>
                  <Status tone="green">Confirmed</Status>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Panel>
    </>
  );
}

function Marketing({ onExport }) {
  return (
    <>
      <ReportIntro report={reports.marketing} onExport={onExport} />
      <div className="demo-banner compact">
        <strong>Sample campaign data</strong>
        <span>
          This report demonstrates how email tools, CRM data and enquiries could
          appear together.
        </span>
      </div>
      <div className="kpi-grid five">
        <KpiCard
          label="Emails delivered"
          value="24,860"
          change="98.2%"
          note="delivery rate"
        />
        <KpiCard
          label="Unique opens"
          value="9,842"
          change="39.6%"
          note="+4.2 pts vs average"
          tone="green"
        />
        <KpiCard
          label="Link clicks"
          value="2,214"
          change="8.9%"
          note="click-through rate"
        />
        <KpiCard
          label="Replies"
          value="486"
          change="2.0%"
          note="human responses"
          tone="orange"
        />
        <KpiCard
          label="Qualified enquiries"
          value="74"
          change="15.2%"
          note="of replies"
          tone="green"
        />
      </div>
      <div className="dashboard-grid wide-left">
        <Panel title="Email performance funnel" subtitle="Last 30 days">
          <div className="email-funnel">
            <div>
              <span>Delivered</span>
              <strong>24,860</strong>
              <i style={{ width: "100%" }} />
            </div>
            <div>
              <span>Opened</span>
              <strong>9,842</strong>
              <i style={{ width: "39.6%" }} />
            </div>
            <div>
              <span>Clicked</span>
              <strong>2,214</strong>
              <i style={{ width: "22.5%" }} />
            </div>
            <div>
              <span>Replied</span>
              <strong>486</strong>
              <i style={{ width: "22%" }} />
            </div>
            <div>
              <span>Qualified</span>
              <strong>74</strong>
              <i style={{ width: "15.2%" }} />
            </div>
          </div>
        </Panel>
        <Panel title="Engagement quality" subtitle="Useful owner indicators">
          <div className="donut-row">
            <Donut value={39.6} label="Open rate" color="#0c4b83" />
            <Donut value={8.9} label="Click rate" color="#12a6a2" />
          </div>
          <div className="insight-box">
            <strong>What this means</strong>
            <p>
              Subject lines are working. The next opportunity is improving the
              call to action after a recipient opens the email.
            </p>
          </div>
        </Panel>
      </div>
      <Panel
        title="Campaign performance"
        subtitle="Compare results without opening multiple tools"
      >
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Campaign</th>
                <th>Audience</th>
                <th>Delivered</th>
                <th>Open rate</th>
                <th>Click rate</th>
                <th>Replies</th>
                <th>Outcome</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>Soft tissue export range</strong>
                  <small>Sent 18 Nov</small>
                </td>
                <td>Export buyers</td>
                <td>5,420</td>
                <td>46.8%</td>
                <td>12.1%</td>
                <td>164</td>
                <td>
                  <Status tone="green">Best performer</Status>
                </td>
              </tr>
              <tr>
                <td>
                  <strong>Recycled kraft availability</strong>
                  <small>Sent 11 Nov</small>
                </td>
                <td>Domestic converters</td>
                <td>7,180</td>
                <td>41.2%</td>
                <td>9.4%</td>
                <td>137</td>
                <td>
                  <Status tone="green">Strong</Status>
                </td>
              </tr>
              <tr>
                <td>
                  <strong>November product update</strong>
                  <small>Sent 4 Nov</small>
                </td>
                <td>All contacts</td>
                <td>9,640</td>
                <td>34.6%</td>
                <td>6.2%</td>
                <td>143</td>
                <td>
                  <Status tone="blue">Average</Status>
                </td>
              </tr>
              <tr>
                <td>
                  <strong>Dormant buyer reactivation</strong>
                  <small>Sent 28 Oct</small>
                </td>
                <td>Inactive accounts</td>
                <td>2,620</td>
                <td>27.9%</td>
                <td>4.1%</td>
                <td>42</td>
                <td>
                  <Status tone="amber">Needs revision</Status>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Panel>
      <div className="dashboard-grid equal">
        <Panel
          title="Best-performing content"
          subtitle="Based on clicks and replies"
        >
          <div className="rank-list">
            <div>
              <b>1</b>
              <span>
                <strong>Product specification sheet</strong>
                <small>842 clicks</small>
              </span>
              <em>38%</em>
            </div>
            <div>
              <b>2</b>
              <span>
                <strong>Request a sample</strong>
                <small>604 clicks</small>
              </span>
              <em>27%</em>
            </div>
            <div>
              <b>3</b>
              <span>
                <strong>Recycled paper credentials</strong>
                <small>418 clicks</small>
              </span>
              <em>19%</em>
            </div>
          </div>
        </Panel>
        <Panel title="AI campaign note" subtitle="Plain-language summary">
          <div className="ai-note">
            <span className="ai-orb">AI</span>
            <div>
              <p>
                The soft tissue export campaign generated the most qualified
                interest. Buyers who opened the specification sheet were three
                times more likely to reply.
              </p>
              <button>Draft a follow-up audience</button>
            </div>
          </div>
        </Panel>
      </div>
    </>
  );
}

function Operations({ onExport }) {
  const orders = [
    {
      id: "JS-1847",
      customer: "Horizon Foods",
      product: "MG Kraft 80",
      qty: "120 MT",
      promise: "Today, 6 PM",
      confidence: 94,
      tone: "green",
      note: "QA released. Truck at gate.",
    },
    {
      id: "JS-1852",
      customer: "Emirates Trading",
      product: "Soft tissue 17",
      qty: "80 MT",
      promise: "Tomorrow, 10 AM",
      confidence: 62,
      tone: "amber",
      note: "Three reels on moisture hold.",
    },
    {
      id: "JS-1861",
      customer: "Sri Lanka Paper Co.",
      product: "MG Poster 90",
      qty: "140 MT",
      promise: "Thursday, 9 AM",
      confidence: 41,
      tone: "red",
      note: "Production short by 28 MT.",
    },
    {
      id: "JS-1864",
      customer: "Coastal Consumer",
      product: "Brown tissue 22",
      qty: "72 MT",
      promise: "Friday, 4 PM",
      confidence: 91,
      tone: "green",
      note: "Ready to load.",
    },
  ];
  return (
    <>
      <ReportIntro report={reports.operations} onExport={onExport} />
      <div className="kpi-grid four">
        <KpiCard
          label="Production today"
          value="168 MT"
          change="96% plan"
          note="across active lines"
          trend={[82, 91, 88, 94, 96]}
        />
        <KpiCard
          label="First-pass quality"
          value="97.4%"
          change="+0.8 pts"
          note="without rework"
          trend={[95, 96, 95.8, 97, 97.4]}
          tone="green"
        />
        <KpiCard
          label="Orders ready"
          value="31 / 41"
          change="76%"
          note="stock, QA and docs ready"
          trend={[61, 66, 68, 72, 76]}
        />
        <KpiCard
          label="At-risk orders"
          value="3"
          change="2 urgent"
          note="owner action recommended"
          trend={[1, 1, 2, 4, 3]}
          tone="orange"
        />
      </div>
      <div className="dashboard-grid equal">
        <Panel title="Plant utilisation" subtitle="Illustrative daily position">
          <div className="util-list">
            <div>
              <span>
                <strong>PM1</strong> MG Kraft
              </span>
              <div>
                <i style={{ width: "88%" }} />
              </div>
              <b>88%</b>
            </div>
            <div>
              <span>
                <strong>PM2</strong> Tissue
              </span>
              <div>
                <i style={{ width: "73%" }} />
              </div>
              <b>73%</b>
            </div>
            <div>
              <span>
                <strong>Converting</strong> Tissue products
              </span>
              <div>
                <i style={{ width: "81%" }} />
              </div>
              <b>81%</b>
            </div>
          </div>
        </Panel>
        <Panel title="Quality watch" subtitle="Signals that require review">
          <div className="quality-list">
            <div>
              <Status tone="red">Action</Status>
              <span>
                <strong>Moisture drift on PM2</strong>
                <small>7.6% versus 7.0% demo limit</small>
              </span>
            </div>
            <div>
              <Status tone="amber">Watch</Status>
              <span>
                <strong>GSM variation on reel K2411</strong>
                <small>Still within illustrative tolerance</small>
              </span>
            </div>
            <div>
              <Status tone="green">Clear</Status>
              <span>
                <strong>Brightness and tensile</strong>
                <small>All recent tests within sample spec</small>
              </span>
            </div>
          </div>
        </Panel>
      </div>
      <Panel
        title="Dispatch confidence"
        subtitle="A single view of stock, QA release, documents and vehicle readiness"
      >
        <div className="order-cards">
          {orders.map((o) => (
            <div className="order-card" key={o.id}>
              <div className="order-top">
                <span>{o.id}</span>
                <Status tone={o.tone}>{o.confidence}% confidence</Status>
              </div>
              <h3>{o.customer}</h3>
              <p>
                {o.product} · {o.qty}
              </p>
              <div className="order-promise">
                <span>Promised</span>
                <strong>{o.promise}</strong>
              </div>
              <small>{o.note}</small>
            </div>
          ))}
        </div>
      </Panel>
      <Panel
        title="AI operations brief"
        subtitle="What the owner needs to know"
      >
        <div className="ai-note large">
          <span className="ai-orb">AI</span>
          <div>
            <p>
              Two orders need action. Moving 28 MT of MG Poster stock from
              Warehouse North to Plant B would raise the Sri Lanka order's dispatch
              confidence from 41% to an estimated 82%. The Emirates order needs
              a QA decision before 2 PM.
            </p>
            <div className="button-row">
              <button>Simulate stock transfer</button>
              <button className="text-button">Open full order</button>
            </div>
          </div>
        </div>
      </Panel>
    </>
  );
}

function Customers({ onExport }) {
  return (
    <>
      <ReportIntro report={reports.customers} onExport={onExport} />
      <div className="kpi-grid four">
        <KpiCard
          label="Active customers"
          value="186"
          change="+12"
          note="ordered in last 90 days"
        />
        <KpiCard
          label="Repeat order rate"
          value="72%"
          change="+4.1 pts"
          note="illustrative cohort"
          tone="green"
        />
        <KpiCard
          label="Total outstanding"
          value="₹64.2L"
          change="₹18.4L >45d"
          note="sample receivables"
          tone="orange"
        />
        <KpiCard
          label="Collection this month"
          value="₹1.08 Cr"
          change="86% target"
          note="as of today"
        />
      </div>
      <div className="dashboard-grid equal">
        <Panel title="Outstanding by age" subtitle="Where follow-up is needed">
          <div className="aging-bars">
            <div>
              <span>0–30 days</span>
              <div>
                <i style={{ width: "100%" }} />
              </div>
              <strong>₹31.8L</strong>
            </div>
            <div>
              <span>31–45 days</span>
              <div>
                <i style={{ width: "54%" }} />
              </div>
              <strong>₹17.1L</strong>
            </div>
            <div>
              <span>46–90 days</span>
              <div>
                <i className="warn" style={{ width: "35%" }} />
              </div>
              <strong>₹11.2L</strong>
            </div>
            <div>
              <span>90+ days</span>
              <div>
                <i className="risk" style={{ width: "13%" }} />
              </div>
              <strong>₹4.1L</strong>
            </div>
          </div>
        </Panel>
        <Panel
          title="Customer health"
          subtitle="Sample portfolio classification"
        >
          <div className="donut-row">
            <Donut value={78} label="Healthy" color="#168a62" />
            <Donut value={14} label="Watch" color="#e49a2f" />
          </div>
          <div className="health-note">
            <span>
              <i className="green" />
              145 healthy
            </span>
            <span>
              <i className="amber" />
              26 watch
            </span>
            <span>
              <i className="red" />
              15 action
            </span>
          </div>
        </Panel>
      </div>
      <Panel
        title="Collection priorities"
        subtitle="Accounts ordered by urgency"
      >
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Account</th>
                <th>Outstanding</th>
                <th>Oldest invoice</th>
                <th>Recent order</th>
                <th>Suggested follow-up</th>
                <th>Priority</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>Northstar Paper</strong>
                  <small>North India</small>
                </td>
                <td>₹8.4L</td>
                <td>67 days</td>
                <td>₹16.8L</td>
                <td>Owner call before dispatch release</td>
                <td>
                  <Status tone="red">High</Status>
                </td>
              </tr>
              <tr>
                <td>
                  <strong>Metro Converters</strong>
                  <small>West India</small>
                </td>
                <td>₹5.7L</td>
                <td>51 days</td>
                <td>₹9.2L</td>
                <td>Share statement and confirm date</td>
                <td>
                  <Status tone="amber">Medium</Status>
                </td>
              </tr>
              <tr>
                <td>
                  <strong>Coastal Consumer</strong>
                  <small>South India</small>
                </td>
                <td>₹4.3L</td>
                <td>38 days</td>
                <td>₹13.1L</td>
                <td>Friendly reminder with documents</td>
                <td>
                  <Status tone="blue">Normal</Status>
                </td>
              </tr>
              <tr>
                <td>
                  <strong>Emirates Trading</strong>
                  <small>Export</small>
                </td>
                <td>₹3.8L</td>
                <td>29 days</td>
                <td>₹24.6L</td>
                <td>No action required today</td>
                <td>
                  <Status tone="green">Healthy</Status>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Panel>
    </>
  );
}

function Sustainability({ onExport }) {
  return (
    <>
      <ReportIntro report={reports.sustainability} onExport={onExport} />
      <div className="demo-banner compact">
        <strong>Illustrative ESG view</strong>
        <span>
          Definitions, targets and calculation methods would be agreed with the
          business before live reporting.
        </span>
      </div>
      <div className="kpi-grid four">
        <KpiCard
          label="Recycled fibre share"
          value="86%"
          change="+3 pts"
          note="sample production mix"
          tone="green"
        />
        <KpiCard
          label="Water intensity"
          value="8.6 m³/MT"
          change="−5.4%"
          note="vs sample baseline"
          tone="green"
        />
        <KpiCard
          label="Energy intensity"
          value="612 kWh/MT"
          change="−2.8%"
          note="illustrative meter data"
        />
        <KpiCard
          label="Waste recovered"
          value="94%"
          change="+1.6 pts"
          note="reused or recycled"
          tone="green"
        />
      </div>
      <div className="dashboard-grid equal">
        <Panel
          title="Resource intensity trend"
          subtitle="Indexed per tonne produced"
        >
          <div className="resource-lines">
            <div className="resource-head">
              <span>
                <i className="water" />
                Water
              </span>
              <span>
                <i className="energy" />
                Energy
              </span>
            </div>
            <svg
              viewBox="0 0 640 230"
              role="img"
              aria-label="Water and energy intensity trend"
            >
              <g className="grid-lines">
                <line x1="40" y1="30" x2="620" y2="30" />
                <line x1="40" y1="90" x2="620" y2="90" />
                <line x1="40" y1="150" x2="620" y2="150" />
                <line x1="40" y1="210" x2="620" y2="210" />
              </g>
              <polyline
                className="line water"
                points="45,48 155,66 265,82 375,104 485,119 615,138"
              />
              <polyline
                className="line energy"
                points="45,78 155,72 265,95 375,102 485,128 615,122"
              />
              {["Jun", "Jul", "Aug", "Sep", "Oct", "Nov"].map((x, i) => (
                <text key={x} x={45 + i * 114} y="228">
                  {x}
                </text>
              ))}
            </svg>
          </div>
        </Panel>
        <Panel title="Recycled fibre mix" subtitle="Illustrative current month">
          <div className="mix-layout vertical">
            <div
              className="segmented-donut large"
              style={{
                background: `conic-gradient(#168a62 0 86%, #d7e1e7 86%)`,
              }}
            >
              <div>
                <strong>86%</strong>
                <span>Recycled</span>
              </div>
            </div>
            <div className="sustain-note">
              <strong>Owner view</strong>
              <p>
                A live version could combine weighbridge, purchase and
                production data, with an audit trail for each calculation.
              </p>
            </div>
          </div>
        </Panel>
      </div>
      <Panel
        title="What this report could answer"
        subtitle="Built for practical decisions and customer requests"
      >
        <div className="question-grid">
          <div>
            <strong>Customer questionnaires</strong>
            <p>
              Answer recycled content, resource intensity and certification
              questions from one approved source.
            </p>
          </div>
          <div>
            <strong>Monthly operating review</strong>
            <p>
              See resource use per tonne by machine, grade, shift or production
              period.
            </p>
          </div>
          <div>
            <strong>Target tracking</strong>
            <p>
              Compare actual performance with a target and explain the main
              variance.
            </p>
          </div>
          <div>
            <strong>Evidence pack</strong>
            <p>
              Keep source readings and calculation notes ready for internal or
              external review.
            </p>
          </div>
        </div>
      </Panel>
    </>
  );
}

const assistantAnswers = {
  "What needs my attention today?":
    "Two dispatch commitments need attention first. Order JS-1861 has a production shortage and JS-1852 needs a QA decision before 2 PM. Collections are the next priority: ₹18.4L will cross 45 days this week across seven accounts.",
  "Which email campaign performed best?":
    "The sample 'Soft tissue export range' campaign performed best. It delivered a 46.8% open rate, 12.1% click rate and 164 replies. Recipients who opened the specification sheet were the strongest follow-up audience.",
  "Show orders at risk":
    "Three sample orders are currently at risk. JS-1861 is urgent at 41% dispatch confidence. JS-1852 is at 62% because of a moisture hold. A third domestic order is waiting for vehicle confirmation.",
  "Who should collections call first?":
    "Northstar Paper should be called first. The account has ₹8.4L outstanding, the oldest invoice is 67 days, and a new ₹16.8L order is awaiting the next commercial decision.",
};

function Assistant() {
  const [messages, setMessages] = useState([
    {
      role: "ai",
      text: "Good morning. I can explain any report in simple language. Try one of the questions below, or type your own.",
    },
  ]);
  const [input, setInput] = useState("");
  const ask = (question) => {
    if (!question.trim()) return;
    const answer =
      assistantAnswers[question] ||
      "In a live version, I would search the connected sales, production, dispatch and finance data, then answer with the source records. This prototype is using illustrative responses only.";
    setMessages((m) => [
      ...m,
      { role: "user", text: question },
      { role: "ai", text: answer },
    ]);
    setInput("");
  };
  return (
    <div className="assistant-page">
      <div className="assistant-hero">
        <span className="ai-orb large">AI</span>
        <div>
          <div className="eyebrow">ARQ data assistant</div>
          <h1>Ask the business in plain language</h1>
          <p>
            Designed for owners and teams who want an answer without opening
            five reports.
          </p>
        </div>
      </div>
      <div className="assistant-shell">
        <div className="chat-stream">
          {messages.map((m, i) => (
            <div className={`message ${m.role}`} key={i}>
              {m.role === "ai" && <span className="ai-orb">AI</span>}
              <div>
                {m.text}
                {m.role === "ai" && i > 0 && (
                  <small>Sample answer · based on prototype data</small>
                )}
              </div>
            </div>
          ))}
        </div>
        <div className="prompt-chips">
          {Object.keys(assistantAnswers).map((q) => (
            <button key={q} onClick={() => ask(q)}>
              {q}
            </button>
          ))}
        </div>
        <form
          className="chat-input"
          onSubmit={(e) => {
            e.preventDefault();
            ask(input);
          }}
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about sales, email, orders, quality or collections…"
          />
          <button type="submit">Ask ARQ</button>
        </form>
      </div>
      <div className="assistant-trust">
        <div>
          <strong>Answers with context</strong>
          <span>
            Each response can show the report, row or document it came from.
          </span>
        </div>
        <div>
          <strong>Works in your language</strong>
          <span>
            English, Hindi and regional languages can be supported in the live system.
          </span>
        </div>
        <div>
          <strong>Access stays controlled</strong>
          <span>
            Owners and teams only see the information allowed for their role.
          </span>
        </div>
      </div>
    </div>
  );
}

function Blueprint({ setActive }) {
  return (
    <div className="blueprint-page">
      <div className="blueprint-hero">
        <div>
          <div className="eyebrow">A platform shaped around your business</div>
          <h1>One view for the owner. The right report for every team.</h1>
          <p>
            This prototype shows how commercial, operational and customer
            information could come together. The live system would be designed
            around the way ARQ Packaging already works.
          </p>
          <button
            className="primary-button"
            onClick={() => setActive("overview")}
          >
            Explore the prototype
          </button>
        </div>
        <div className="hero-image" aria-hidden="true">
          <div>
            <strong>8 reports</strong>
            <span>in one owner view</span>
          </div>
        </div>
      </div>
      <div className="fact-strip">
        <div>
          <strong>4 sites</strong>
          <span>Plants and warehouses (sample)</span>
        </div>
        <div>
          <strong>50,000 tonnes</strong>
          <span>Annual capacity (sample)</span>
        </div>
        <div>
          <strong>6 markets</strong>
          <span>Served (sample)</span>
        </div>
        <div>
          <strong>100% dummy</strong>
          <span>No real company data</span>
        </div>
      </div>
      <div className="blueprint-section">
        <div className="section-title">
          <div className="eyebrow">How we would build it</div>
          <h2>Measure first. Show the design. Build what fits.</h2>
          <p>
            The same hands-on approach ARQ uses for growing businesses, applied
            to a packaging business.
          </p>
        </div>
        <div className="process-grid">
          <div>
            <b>01</b>
            <h3>Understand the work</h3>
            <p>
              Sit with the owner and teams to identify the reports, decisions
              and data sources that matter most.
            </p>
            <small>Requirement session</small>
          </div>
          <div>
            <b>02</b>
            <h3>Refine this prototype</h3>
            <p>
              Replace assumptions with your terminology, report logic and a
              small sample of approved data.
            </p>
            <small>Working demonstration</small>
          </div>
          <div>
            <b>03</b>
            <h3>Connect one priority area</h3>
            <p>
              Start with the report that gives the clearest value, test it with
              users and improve it together.
            </p>
            <small>Focused pilot</small>
          </div>
          <div>
            <b>04</b>
            <h3>Grow the platform</h3>
            <p>
              Add reports, alerts, automations and assistants only when the
              first area works well.
            </p>
            <small>Step-by-step expansion</small>
          </div>
        </div>
      </div>
      <div className="blueprint-section pale">
        <div className="section-title">
          <div className="eyebrow">Designed to work with what you use</div>
          <h2>No need to change everything on day one</h2>
        </div>
        <div className="source-grid">
          <span>ERP</span>
          <span>Excel</span>
          <span>Email tools</span>
          <span>QA records</span>
          <span>Dispatch sheets</span>
          <span>WhatsApp</span>
          <span>Shared folders</span>
          <span>Paper registers</span>
        </div>
      </div>
      <div className="trust-grid">
        <div>
          <h3>Your data stays yours</h3>
          <p>
            Ownership, export access and confidentiality would be agreed before
            any live data is used.
          </p>
        </div>
        <div>
          <h3>Access for each role</h3>
          <p>
            Owners, managers and staff can each see the reports and actions
            relevant to their work.
          </p>
        </div>
        <div>
          <h3>Clear source trail</h3>
          <p>
            Important answers can link back to the record, document or
            calculation behind them.
          </p>
        </div>
      </div>
    </div>
  );
}

function Contact() {
  return (
    <div className="contact-page">
      <div className="contact-card">
        <div className="contact-copy">
          <div className="eyebrow">Next step</div>
          <h1>Let’s shape the first useful version together.</h1>
          <p>
            A short requirement session is enough to choose the reports that
            matter most, clarify the sample data needed, and decide what the
            next demonstration should show.
          </p>
          <div className="contact-actions">
            <a
              className="primary-button"
              href="https://wa.me/919727067044"
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp ARQ
            </a>
            <a
              className="secondary-button"
              href="mailto:contact@arqoneailabs.space"
            >
              Email us
            </a>
          </div>
          <div className="contact-details">
            <a href="tel:+919727067044">
              <span>Call / WhatsApp</span>
              <strong>+91 97270 67044</strong>
            </a>
            <a href="mailto:contact@arqoneailabs.space">
              <span>Email</span>
              <strong>contact@arqoneailabs.space</strong>
            </a>
            <a
              href="https://arqoneailabs.space"
              target="_blank"
              rel="noreferrer"
            >
              <span>Website</span>
              <strong>arqoneailabs.space</strong>
            </a>
            <a
              href="https://linkedin.com/company/arq-one-ai-labs"
              target="_blank"
              rel="noreferrer"
            >
              <span>LinkedIn</span>
              <strong>ARQ One AI Labs</strong>
            </a>
          </div>
        </div>
        <div className="contact-logo">
          <img src="/assets/arq-one-logo.png" alt="ARQ One AI Labs" />
          <p>Custom software and AI for growing businesses</p>
        </div>
      </div>
      <div className="contact-note">
        <strong>What to bring to the conversation</strong>
        <div>
          <span>The three reports you review most often</span>
          <span>One decision that takes too long today</span>
          <span>A sample file with dummy or approved data</span>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [active, setActive] = useState("overview");
  const [period, setPeriod] = useState("Last 30 days");
  const [plant, setPlant] = useState("All locations");
  const [menuOpen, setMenuOpen] = useState(false);
  const [toast, setToast] = useState("");
  const onExport = () => {
    setToast("Demo report prepared. Export is simulated in this prototype.");
    window.setTimeout(() => setToast(""), 3200);
  };
  const content = useMemo(
    () =>
      ({
        overview: <Overview setActive={setActive} onExport={onExport} />,
        sales: <Sales onExport={onExport} />,
        marketing: <Marketing onExport={onExport} />,
        operations: <Operations onExport={onExport} />,
        customers: <Customers onExport={onExport} />,
        sustainability: <Sustainability onExport={onExport} />,
        assistant: <Assistant />,
        blueprint: <Blueprint setActive={setActive} />,
        contact: <Contact />,
      })[active],
    [active],
  );
  return (
    <div className="app-shell">
      <Sidebar
        active={active}
        setActive={setActive}
        open={menuOpen}
        setOpen={setMenuOpen}
      />
      {menuOpen && (
        <button
          className="overlay"
          aria-label="Close menu"
          onClick={() => setMenuOpen(false)}
        />
      )}
      <div className="main-shell">
        <Topbar
          active={active}
          period={period}
          setPeriod={setPeriod}
          plant={plant}
          setPlant={setPlant}
          setMenuOpen={setMenuOpen}
        />
        <main className="content">
          {content}
          <footer>
            <span>ARQ Insight · Prototype by ARQ One AI Labs</span>
            <span>Illustrative data only · No live systems connected</span>
          </footer>
        </main>
      </div>
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
