import { useMemo } from "react";
import * as THREE from "three";
import { useParts } from "@/components/kit/codeModel";

export default function KyzyneSculpturalK() {
  const f = useParts(
    () => ({
      titanium: new THREE.MeshPhysicalMaterial({
        name: "titanium",
        color: new THREE.Color("#0E1628"),
        metalness: 0.92,
        roughness: 0.16,
        clearcoat: 0.8,
        clearcoatRoughness: 0.08,
        reflectivity: 0.9,
      }),
      champagneBevel: new THREE.MeshStandardMaterial({
        name: "champagneBevel",
        color: new THREE.Color("#D8C7A3"),
        metalness: 0.92,
        roughness: 0.18,
      }),
      royalBlueMetal: new THREE.MeshPhysicalMaterial({
        name: "royalBlueMetal",
        color: new THREE.Color("#3B5BFF"),
        metalness: 0.85,
        roughness: 0.2,
        clearcoat: 0.5,
      }),
      cyanCore: new THREE.MeshStandardMaterial({
        name: "cyanCore",
        color: new THREE.Color("#22D3EE"),
        emissive: new THREE.Color("#22D3EE"),
        emissiveIntensity: 0.85,
        roughness: 0.1,
      }),
      graphiteBase: new THREE.MeshStandardMaterial({
        name: "graphiteBase",
        color: new THREE.Color("#080D18"),
        metalness: 0.8,
        roughness: 0.3,
      }),
    }),
    []
  );

  const kGeometries = useMemo(() => {
    // 1. Sharp Architectural Vertical Monolith (Stem)
    const stemShape = new THREE.Shape();
    stemShape.moveTo(-1.25, -1.6);
    stemShape.lineTo(-0.45, -1.6);
    stemShape.lineTo(-0.45, 1.6);
    stemShape.lineTo(-1.25, 1.6);
    stemShape.closePath();

    // 2. Precision Chamfered Upper Arm
    const upperShape = new THREE.Shape();
    upperShape.moveTo(-0.45, 0.0);
    upperShape.lineTo(1.25, 1.6);
    upperShape.lineTo(1.7, 1.35);
    upperShape.lineTo(-0.05, -0.35);
    upperShape.closePath();

    // 3. Lower Anchor Arm
    const lowerShape = new THREE.Shape();
    lowerShape.moveTo(-0.25, -0.2);
    lowerShape.lineTo(1.5, -1.6);
    lowerShape.lineTo(1.05, -1.6);
    lowerShape.lineTo(-0.45, -0.7);
    lowerShape.closePath();

    // Architectural Extrusions with controlled chamfers
    const extrudeOpts = {
      depth: 0.65,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 1,
      bevelSize: 0.05,
      bevelThickness: 0.05,
    };

    const gStem = new THREE.ExtrudeGeometry(stemShape, extrudeOpts);
    gStem.center();

    const gUpper = new THREE.ExtrudeGeometry(upperShape, extrudeOpts);
    gUpper.center();

    const gLower = new THREE.ExtrudeGeometry(lowerShape, extrudeOpts);
    gLower.center();

    // Bevel highlight trim strips (Warm Sand / Champagne Edge)
    const champEdgeShape = new THREE.Shape();
    champEdgeShape.moveTo(0, 0);
    champEdgeShape.lineTo(0.035, 0.035);
    champEdgeShape.lineTo(1.75, 1.6);
    champEdgeShape.lineTo(1.68, 1.6);
    champEdgeShape.closePath();
    const gChampEdge = new THREE.ExtrudeGeometry(champEdgeShape, { depth: 0.67, bevelEnabled: false });
    gChampEdge.center();

    // Recessed Electric Cyan Glow Blade
    const gCyanBlade = new THREE.BoxGeometry(0.08, 1.8, 0.45);

    // Royal Blue Architectural Joint Block
    const gRoyalJoint = new THREE.BoxGeometry(0.35, 0.45, 0.68);

    return { gStem, gUpper, gLower, gChampEdge, gCyanBlade, gRoyalJoint };
  }, []);

  return (
    <group name="kyzyne-k-sculpture" position={[0, 0, 0]}>
      {/* Precision Controlled Lighting for Architectural Reflections */}
      <ambientLight intensity={0.4} color="#0A1020" />
      <directionalLight position={[4, 5, 6]} intensity={1.8} color="#F7F5EF" />
      <directionalLight position={[-5, -3, -4]} intensity={1.2} color="#3B5BFF" />
      <pointLight position={[0.4, 0.2, 0.5]} intensity={2.8} distance={4.5} color="#22D3EE" />
      <pointLight position={[-1.2, -1.0, 0.8]} intensity={1.5} distance={3.5} color="#D8C7A3" />

      {/* Main Structural Vertical Stem */}
      <group name="part-stem" position={[-0.75, 0, 0]}>
        <mesh geometry={kGeometries.gStem} material={f.titanium} castShadow receiveShadow />
      </group>

      {/* Upper Arm with Warm Sand Bevel Reflection */}
      <group name="part-upper-arm" position={[0.48, 0.68, 0.02]}>
        <mesh geometry={kGeometries.gUpper} material={f.titanium} castShadow receiveShadow />
        <mesh geometry={kGeometries.gChampEdge} material={f.champagneBevel} position={[-0.04, 0.02, 0.01]} />
      </group>

      {/* Lower Arm with Royal Blue Accent Accentuation */}
      <group name="part-lower-arm" position={[0.42, -0.78, -0.02]}>
        <mesh geometry={kGeometries.gLower} material={f.titanium} castShadow receiveShadow />
      </group>

      {/* Royal Blue Architectural Connector Node */}
      <group name="part-joint-node" position={[-0.2, -0.05, 0.01]}>
        <mesh geometry={kGeometries.gRoyalJoint} material={f.royalBlueMetal} castShadow />
      </group>

      {/* Recessed Electric Cyan Glow Blade Core */}
      <group name="part-cyan-blade" position={[-0.12, 0, 0]}>
        <mesh geometry={kGeometries.gCyanBlade} material={f.cyanCore} />
      </group>
    </group>
  );
}
