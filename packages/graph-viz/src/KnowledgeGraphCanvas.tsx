import { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Line, OrbitControls, Text } from "@react-three/drei";
import type { Group } from "three";
import type { KnowledgeGraphData, KnowledgeNode } from "@cognicwium/shared-types";
import { ENTITY_COLORS, SAMPLE_KNOWLEDGE_GRAPH } from "./sampleGraph";

export interface KnowledgeGraphCanvasProps {
  data?: KnowledgeGraphData;
  height?: string | number;
  onSelectNode?: (node: KnowledgeNode | null) => void;
}

function resolveNodePosition(node: KnowledgeNode, index: number, total: number): [number, number, number] {
  if (node.position) return node.position;
  const angle = (index / Math.max(total, 1)) * Math.PI * 2;
  const radius = 2.4;
  return [Math.cos(angle) * radius, Math.sin(angle * 2) * 0.8, Math.sin(angle) * radius];
}

interface GraphSceneProps {
  data: KnowledgeGraphData;
  selectedId: string | null;
  onSelect: (node: KnowledgeNode | null) => void;
}

function GraphScene({ data, selectedId, onSelect }: GraphSceneProps) {
  const groupRef = useRef<Group>(null);

  const positionedNodes = useMemo(() => {
    return data.nodes.map((node, idx) => ({
      node,
      position: resolveNodePosition(node, idx, data.nodes.length),
    }));
  }, [data.nodes]);

  const positionMap = useMemo(() => {
    const map = new Map<string, [number, number, number]>();
    for (const item of positionedNodes) {
      map.set(item.node.id, item.position);
    }
    return map;
  }, [positionedNodes]);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.08;
    }
  });

  return (
    <>
      <ambientLight intensity={0.65} />
      <pointLight position={[6, 6, 6]} intensity={1.2} />
      <pointLight position={[-6, -4, -6]} intensity={0.5} color="#60a5fa" />

      <group ref={groupRef}>
        {data.edges.map((edge) => {
          const start = positionMap.get(edge.source);
          const end = positionMap.get(edge.target);
          if (!start || !end) return null;
          return (
            <Line
              key={edge.id}
              points={[start, end]}
              color="#52525b"
              lineWidth={1.25}
              transparent
              opacity={0.75}
            />
          );
        })}

        {positionedNodes.map(({ node, position }) => {
          const isSelected = selectedId === node.id;
          const color = ENTITY_COLORS[node.kind] ?? "#a1a1aa";
          return (
            <group key={node.id} position={position}>
              <mesh
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect(isSelected ? null : node);
                }}
              >
                <sphereGeometry args={[isSelected ? 0.28 : 0.2, 24, 24]} />
                <meshStandardMaterial
                  color={color}
                  emissive={color}
                  emissiveIntensity={isSelected ? 0.55 : 0.2}
                  roughness={0.3}
                  metalness={0.2}
                />
              </mesh>
              <Text
                position={[0, 0.34, 0]}
                fontSize={0.14}
                color="#e4e4e7"
                anchorX="center"
                anchorY="bottom"
                maxWidth={2.2}
              >
                {node.label}
              </Text>
            </group>
          );
        })}
      </group>

      <OrbitControls enableDamping dampingFactor={0.08} minDistance={2.5} maxDistance={10} />
    </>
  );
}

export function KnowledgeGraphCanvas({
  data = SAMPLE_KNOWLEDGE_GRAPH,
  height = 420,
  onSelectNode,
}: KnowledgeGraphCanvasProps) {
  const [selected, setSelected] = useState<KnowledgeNode | null>(null);

  const handleSelect = (node: KnowledgeNode | null) => {
    setSelected(node);
    onSelectNode?.(node);
  };

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: typeof height === "number" ? `${height}px` : height,
        borderRadius: "10px",
        overflow: "hidden",
        border: "1px solid #27272a",
        background: "radial-gradient(circle at 50% 35%, #18181b 0%, #09090b 100%)",
      }}
    >
      <Canvas
        camera={{ position: [0, 1.4, 5.6], fov: 48 }}
        onPointerMissed={() => handleSelect(null)}
      >
        <GraphScene data={data} selectedId={selected?.id ?? null} onSelect={handleSelect} />
      </Canvas>
      {selected ? (
        <div
          style={{
            position: "absolute",
            left: 12,
            bottom: 12,
            right: 12,
            padding: "10px 12px",
            borderRadius: "8px",
            background: "rgba(9, 9, 11, 0.86)",
            border: "1px solid #3f3f46",
            color: "#fafafa",
            fontSize: "12px",
            lineHeight: 1.4,
          }}
        >
          <div style={{ fontWeight: 600, textTransform: "uppercase", fontSize: "10px", color: "#a1a1aa" }}>
            {selected.kind}
          </div>
          <div style={{ fontWeight: 600, marginTop: 2 }}>{selected.label}</div>
          {selected.summary ? <div style={{ color: "#d4d4d8", marginTop: 2 }}>{selected.summary}</div> : null}
        </div>
      ) : null}
    </div>
  );
}
