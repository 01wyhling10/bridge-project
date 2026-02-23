"use client";
import { useRef } from 'react';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

export default function Garden({ onSelect }: any) {
  // 核心：加载你刚放入 public/models 的模型
  const { scene } = useGLTF('/models/zhuozhengyuan.glb');
  const groupRef = useRef<THREE.Group>(null);

  // 遍历模型，开启阴影投射与接收（提升园林光影质感）
  scene.traverse((child) => {
    if (child instanceof THREE.Mesh) {
      child.castShadow = true;
      child.receiveShadow = true;
    }
  });

  return (
    <group ref={groupRef}>
      <primitive 
        object={scene} 
        // 交互探针：点击整个园林模型触发信息面板
        onClick={(e: any) => {
          e.stopPropagation();
          onSelect({
            name: "拙政园 (Humble Administrator's Garden)",
            function: "明代古典园林的空间拓扑代表作。利用水系与回廊的穿插，实现‘咫尺之内再造乾坤’。",
            detail: "当前视角触发空间数据采集：检测到视线引导（Sightline）与借景（Borrowed Scenery）算法逻辑。"
          });
        }}
      />
    </group>
  );
}

// 预加载机制：提高网页加载速度
useGLTF.preload('/models/zhuozhengyuan.glb');