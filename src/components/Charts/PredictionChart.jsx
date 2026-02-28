import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine } from 'recharts';

const PredictionChart = ({ historicalData, predictedData, targetWeight }) => {
  // Combine historical and predicted data
  const chartData = [
    ...(historicalData || []).map(item => ({
      date: item.date,
      weight: item.weight,
      type: 'actual',
    })),
    ...(predictedData || []).map(item => ({
      date: item.date,
      weight: item.weight,
      type: 'predicted',
    })),
  ];

  const formatDate = (date) => {
    const d = new Date(date);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="glass-dark p-4 rounded-xl border border-slate-700/50 shadow-2xl">
          <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">{formatDate(label)}</p>
          <div className="flex items-end gap-2">
            <p className="text-2xl font-bold text-white font-heading">{payload[0].value}<span className="text-sm font-normal text-slate-400 ml-1">kg</span></p>
          </div>
          <div className="mt-2 flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${data.type === 'predicted' ? 'bg-emerald-400 animate-pulse' : 'bg-cyan-400'}`}></div>
            <p className="text-xs font-medium text-slate-300">
              {data.type === 'predicted' ? 'AI Predicted Weight' : 'Logged Weight'}
            </p>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="glass-dark rounded-2xl p-6 relative overflow-hidden h-full flex flex-col">
      <div className="absolute -top-32 -right-32 w-64 h-64 bg-cyan-500/10 rounded-full blur-[80px] pointer-events-none"></div>

      <div className="mb-6 relative z-10">
        <h2 className="text-xl font-heading font-bold text-white">AI Weight Prediction</h2>
        <p className="text-xs text-slate-400 mt-1">Machine Learning analysis of your historic progress</p>
      </div>

      <div className="flex-1 min-h-[300px] w-full relative z-10">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 20, right: 20, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorWeight" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#22d3ee" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
            <XAxis
              dataKey="date"
              tickFormatter={formatDate}
              stroke="#64748b"
              tick={{ fill: '#94a3b8', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              dy={10}
            />
            <YAxis
              stroke="#64748b"
              tick={{ fill: '#94a3b8', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              domain={['dataMin - 2', 'dataMax + 2']}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#475569', strokeWidth: 1, strokeDasharray: '5 5' }} />

            <ReferenceLine
              y={targetWeight}
              stroke="#10b981"
              strokeDasharray="4 4"
              label={{ value: 'TARGET', position: 'top', fill: '#10b981', fontSize: 10, fontWeight: 700 }}
            />

            <Line
              type="monotone"
              dataKey="weight"
              stroke="url(#colorWeight)"
              strokeWidth={3}
              dot={(props) => {
                const { cx, cy, payload } = props;
                if (payload.type === 'predicted') {
                  return <circle key={`dot-${cx}-${cy}`} cx={cx} cy={cy} r={4} fill="#0f172a" stroke="#10b981" strokeWidth={2} strokeDasharray="2 2" />;
                }
                return <circle key={`dot-${cx}-${cy}`} cx={cx} cy={cy} r={5} fill="#0f172a" stroke="#22d3ee" strokeWidth={2} />;
              }}
              activeDot={{ r: 8, fill: '#22d3ee', stroke: '#0f172a', strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-6 mt-6 pt-4 border-t border-slate-800 text-xs font-medium z-10">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.5)]"></div>
          <span className="text-slate-300">Actual Log</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full border-2 border-emerald-400 border-dashed animate-spin-slow"></div>
          <span className="text-slate-300">AI Prediction</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-0.5 bg-emerald-500 border-dashed border-t-2 border-emerald-500"></div>
          <span className="text-slate-300">Target Goal</span>
        </div>
      </div>
    </div>
  );
};

export default PredictionChart;
