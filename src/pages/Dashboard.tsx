import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  AreaChart, Area
} from 'recharts';
import { Users, DollarSign, Activity, TrendingUp, TrendingDown } from 'lucide-react';
import './Dashboard.css';

const revenueData = [
  { name: 'Jan', value: 4000 },
  { name: 'Feb', value: 3000 },
  { name: 'Mar', value: 5000 },
  { name: 'Apr', value: 4500 },
  { name: 'May', value: 6000 },
  { name: 'Jun', value: 5500 },
  { name: 'Jul', value: 7000 },
];

const userActivityData = [
  { name: 'Mon', active: 120 },
  { name: 'Tue', active: 150 },
  { name: 'Wed', active: 180 },
  { name: 'Thu', active: 140 },
  { name: 'Fri', active: 200 },
  { name: 'Sat', active: 250 },
  { name: 'Sun', active: 220 },
];

export default function Dashboard() {
  return (
    <div className="dashboard-grid animate-fade-in">
      
      {/* KPI Cards */}
      <div className="kpi-cards">
        <div className="kpi-card">
          <div className="kpi-icon primary">
            <DollarSign size={24} />
          </div>
          <div className="kpi-content">
            <h3 className="kpi-title">Total Revenue</h3>
            <div className="kpi-value">$54,230</div>
            <div className="kpi-trend positive">
              <TrendingUp size={14} />
              <span>+12.5% this month</span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon secondary">
            <Users size={24} />
          </div>
          <div className="kpi-content">
            <h3 className="kpi-title">Active Users</h3>
            <div className="kpi-value">2,450</div>
            <div className="kpi-trend positive">
              <TrendingUp size={14} />
              <span>+5.2% this week</span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon accent">
            <Activity size={24} />
          </div>
          <div className="kpi-content">
            <h3 className="kpi-title">Bounce Rate</h3>
            <div className="kpi-value">42.3%</div>
            <div className="kpi-trend negative">
              <TrendingDown size={14} />
              <span>-2.1% from yesterday</span>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Area */}
      <div className="charts-grid">
        <div className="chart-card">
          <div className="chart-header">
            <h2 className="chart-title">Revenue Overview</h2>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} />
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '8px' }}
                  itemStyle={{ color: 'var(--text-main)' }}
                />
                <Area type="monotone" dataKey="value" stroke="var(--primary)" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="chart-card">
          <div className="chart-header">
            <h2 className="chart-title">User Activity</h2>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={userActivityData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} />
                <RechartsTooltip 
                  cursor={{ fill: 'var(--bg-card-hover)' }}
                  contentStyle={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '8px' }}
                />
                <Bar dataKey="active" fill="var(--secondary)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

    </div>
  );
}
