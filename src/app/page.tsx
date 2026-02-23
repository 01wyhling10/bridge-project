"use client";
import { useState, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage, Environment, AdaptiveDpr, Html, useProgress } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import Garden from '@/components/canvas/Garden';

// 加载进度条组件
function Loader() {
  const { progress } = useProgress();
  return <Html center><div className="text-[#2c2c2c] text-xs tracking-widest">资产加载中 {progress.toFixed(0)}%</div></Html>;
}

export default function Home() {
  const [selectedInfo, setSelectedInfo] = useState<any>(null);

  return (
    <main className="relative h-screen w-screen bg-[#f4f1ea] overflow-hidden">
      {/* 图层 1：三维数据可视化场景 */}
      <div className="absolute inset-0 z-0">
        <Canvas dpr={[1, 1.5]} camera={{ position: [0, 5, 20], fov: 45 }} shadows>
          <color attach="background" args={["#f4f1ea"]} />
          <Suspense fallback={<Loader />}>
            {/* 修正 1：移除了引发报错的 center 属性，新版会自动居中 */}
            <Stage intensity={0.4} environment="city" adjustCamera={1.2}>
              <Garden onSelect={setSelectedInfo} />
            </Stage>
            
            <Environment preset="apartment" />
            {/* 修正 2：移除了已被废弃的 disableNormalPass 属性 */}
            <EffectComposer>
              <Bloom luminanceThreshold={0.8} mipmapBlur intensity={0.1} />
              <Vignette offset={0.3} darkness={0.4} />
            </EffectComposer>
          </Suspense>
          <AdaptiveDpr />
          <OrbitControls makeDefault maxPolarAngle={Math.PI / 2 - 0.05} />
        </Canvas>
      </div>

      {/* 图层 2：可视化系统标题 (Apple 极简风) */}
      <div className="absolute top-12 left-12 z-10 pointer-events-none font-serif">
        <h1 className="text-[#2c2c2c] text-5xl tracking-[0.4em] mb-4">咫尺乾坤</h1>
        <div className="h-[1px] w-48 bg-black/20 mb-2"></div>
        <p className="text-[#2c2c2c]/40 text-[10px] tracking-[0.3em] uppercase font-sans">
          Suzhou Garden Spatial Topology Visualization
        </p>
      </div>

      {/* 图层 3：侧边数据溯源面板 */}
      <aside className={`absolute top-12 bottom-12 right-12 w-[420px] bg-white/60 backdrop-blur-3xl rounded-3xl border border-white/40 p-10 text-[#2c2c2c] transition-all duration-700 z-30 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] ${selectedInfo ? 'translate-x-0 opacity-100' : 'translate-x-[120%] opacity-0'}`}>
        {selectedInfo && (
          <div className="h-full flex flex-col">
            <h2 className="text-4xl font-serif mb-6 border-b border-black/10 pb-6 leading-tight">{selectedInfo.name}</h2>
            
            <div className="flex-1 space-y-8 overflow-y-auto pr-4 custom-scrollbar">
              <section>
                <h3 className="text-amber-700 text-[10px] tracking-[0.2em] uppercase mb-3 font-bold">空间逻辑 / Spatial Logic</h3>
                <p className="text-sm leading-relaxed opacity-80">{selectedInfo.function}</p>
              </section>
              
              <section className="bg-black/5 p-6 rounded-2xl border border-black/5">
                <h3 className="text-amber-700 text-[10px] tracking-[0.2em] uppercase mb-4 font-bold">AI 拓扑考证 (DeepSeek-R1)</h3>
                <p className="text-xs opacity-70 leading-loose italic">
                  {selectedInfo.detail}<br/><br/>
                  依据 1911 年前江南造园法则，该区域通过假山遮挡与水面反射，将有限的物理空间在人类视网膜上进行了非线性扩展。
                </p>
              </section>
            </div>

            <button onClick={() => setSelectedInfo(null)} className="mt-8 py-4 rounded-xl border border-black/10 text-[10px] tracking-widest uppercase hover:bg-black hover:text-white transition-all duration-500">
              Close / 关闭数据视图
            </button>
          </div>
        )}
      </aside>
    </main>
  );
}