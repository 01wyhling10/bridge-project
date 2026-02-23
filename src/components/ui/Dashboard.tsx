"use client"

interface DashboardProps {
  load: number;
  explode: number;
  beamCount: number;
}

export default function Dashboard({ load, explode, beamCount }: DashboardProps) {
  // 模拟力学计算公式：σ = F / A
  const stability = (100 - (load * 40) - (explode * 50)).toFixed(1);
  const maxStress = (load * 124.5).toFixed(1);

  return (
    <div className="absolute top-24 left-10 z-20 w-64 space-y-4 pointer-events-none">
      {/* 实时参数监控 */}
      <div className="bg-black/20 backdrop-blur-md border border-white/10 p-4 rounded-sm">
        <h3 className="text-[10px] text-amber-500 tracking-[0.2em] uppercase mb-4">实时力学监控 / Real-time Metrics</h3>
        
        <div className="space-y-3">
          <div className="flex justify-between items-end">
            <span className="text-[10px] text-white/40">结构稳定性</span>
            <span className="text-xl font-mono text-white leading-none">{stability}%</span>
          </div>
          <div className="w-full h-[2px] bg-white/5 overflow-hidden">
            <div 
              className="h-full bg-amber-500 transition-all duration-500" 
              style={{ width: `${stability}%`, backgroundColor: Number(stability) < 40 ? '#ef4444' : '#f59e0b' }}
            />
          </div>

          <div className="flex justify-between items-end pt-2">
            <span className="text-[10px] text-white/40">最大压应力 (MPa)</span>
            <span className="text-xl font-mono text-white leading-none">{maxStress}</span>
          </div>
        </div>
      </div>

      {/* 结构数据 */}
      <div className="bg-black/20 backdrop-blur-md border border-white/10 p-4 rounded-sm">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-[9px] text-white/30 uppercase">构件总数</p>
            <p className="text-lg font-mono text-white">{beamCount * 2 + 5}</p>
          </div>
          <div>
            <p className="text-[9px] text-white/30 uppercase">时间限定</p>
            <p className="text-lg font-mono text-white">Pre-1911</p>
          </div>
        </div>
      </div>
    </div>
  );
}