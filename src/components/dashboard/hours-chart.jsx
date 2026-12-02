export function HoursChart({ data, chartData }) {
  const points = data || chartData || [];
  const maxHours = Math.max(...points.map((p) => p.hours), 8);

  return (
    <div className="w-full">
      <div className="flex items-end gap-2 h-44 pt-6 pb-2 border-b border-zinc-100 dark:border-zinc-800">
        {points.map((item, index) => {
          const heightPercent = maxHours > 0 ? (item.hours / maxHours) * 100 : 0;
          return (
            <div key={index} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
              <span className="text-[10px] font-semibold text-zinc-400 opacity-0 group-hover:opacity-100 transition-opacity">
                {item.hours}h
              </span>
              <div className="w-full max-w-[40px] bg-zinc-100 dark:bg-zinc-800 rounded-t-lg overflow-hidden flex items-end h-full">
                <div
                  className="w-full bg-blue-600 dark:bg-blue-500 rounded-t-lg transition-all duration-500"
                  style={{ height: `${Math.max(heightPercent, 4)}%` }}
                />
              </div>
              <span className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">
                {item.name}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
