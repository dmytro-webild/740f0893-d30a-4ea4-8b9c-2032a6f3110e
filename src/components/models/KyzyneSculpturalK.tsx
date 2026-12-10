import { useMemo } from "react";
import * as THREE from "three";
import { useParts } from "@/components/kit/codeModel";

export default function KyzyneSculpturalK() {
  const f = useParts(
    () => ({
      midnightTitanium: new THREE.MeshPhysicalMaterial({
        name: "midnightTitanium",
        color: new THREE.Color("#0A1020"),
        metalness: 0.94,
        roughness: 0.15,
        clearcoat: 0.85,
        clearcoatRoughness: 0.08,
        reflectivity: 0.95,
      }),
      warmSandBevel: new THREE.MeshStandardMaterial({
        name: "warmSandBevel",
        color: new THREE.Color("#D8C7A3"),
        metalness: 0.9,
        roughness: 0.18,
      }),
      softIvoryPlates: new THREE.MeshPhysicalMaterial({
        name: "softIvoryPlates",
        color: new THREE.Color("#F7F5EF"),
        metalness: 0.35,
        roughness: 0.12,
        clearcoat: 0.9,
        clearcoatRoughness: 0.05,
      }),
      warmSandCore: new THREE.MeshStandardMaterial({
        name: "warmSandCore",
        color: new THREE.Color("#D8C7A3"),
        emissive: new THREE.Color("#D8C7A3"),
        emissiveIntensity: 0.35,
        roughness: 0.15,
      }),
      graphiteBase: new THREE.MeshStandardMaterial({
        name: "graphiteBase",
        color: new THREE.Color("#090B0E"),
        metalness: 0.85,
        roughness: 0.25,
      }),
    }),
    []
  );

  const kGeometries = useMemo(() => {
    // 1. Structural Vertical Stem (Flush X from -1.2 to -0.4)
    const stemShape = new THREE.Shape();
    stemShape.moveTo(-1.2, -1.6);
    stemShape.lineTo(-0.4, -1.6);
    stemShape.lineTo(-0.4, 1.6);
    stemShape.lineTo(-1.2, 1.6);
    stemShape.closePath();

    // 2. Precision Upper Diagonal Arm (Meets Stem right edge X = -0.4 flush)
    const upperShape = new THREE.Shape();
    upperShape.moveTo(-0.4, -0.1);
    upperShape.lineTo(1.4, 1.25);
    upperShape.lineTo(1.4, 1.7);
    upperShape.lineTo(0.9, 1.7);
    upperShape.lineTo(-0.4, 0.7);
    upperShape.closePath();

    // 3. Precision Lower Diagonal Arm (Meets Stem right edge X = -0.4 flush)
    const lowerShape = new THREE.Shape();
    lowerShape.moveTo(-0.4, 0.1);
    lowerShape.lineTo(1.4, -1.7);
    lowerShape.lineTo(0.9, -1.7);
    lowerShape.lineTo(-0.4, -0.7);
    lowerShape.closePath();

    // Architectural Extrusions with controlled chamfers
    const extrudeOpts = {
      depth: 0.65,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 1,
      bevelSize: 0.04,
      bevelThickness: 0.04,
    };

    const gStem = new THREE.ExtrudeGeometry(stemShape, extrudeOpts);
    gStem.translate(0, 0, -0.325);

    const gUpper = new THREE.ExtrudeGeometry(upperShape, extrudeOpts);
    gUpper.translate(0, 0, -0.325);

    const gLower = new THREE.ExtrudeGeometry(lowerShape, extrudeOpts);
    gLower.translate(0, 0, -0.325);

    // Warm Sand Bevel Highlight Strips (Top & Bottom Diagonal Chamfer Edges)
    const upperTrimShape = new THREE.Shape();
    upperTrimShape.moveTo(-0.4, 0.7);
    upperTrimShape.lineTo(-0.4, 0.62);
    upperTrimShape.lineTo(0.9, 1.62);
    upperTrimShape.lineTo(0.9, 1.7);
    upperTrimShape.closePath();

    const gUpperTrim = new THREE.ExtrudeGeometry(upperTrimShape, { depth: 0.67, bevelEnabled: false });
    gUpperTrim.translate(0, 0, -0.335);

    const lowerTrimShape = new THREE.Shape();
    lowerTrimShape.moveTo(-0.4, -0.7);
    lowerTrimShape.lineTo(-0.4, -0.62);
    lowerTrimShape.lineTo(0.9, -1.62);
    lowerTrimShape.lineTo(0.9, -1.7);
    lowerTrimShape.closePath();

    const gLowerTrim = new THREE.ExtrudeGeometry(lowerTrimShape, { depth: 0.67, bevelEnabled: false });
    gLowerTrim.translate(0, 0, -0.335);

    // Stem Front Facet Inset (Soft Ivory / Warm Sand Inlay Plate)
    const stemFacetShape = new THREE.Shape();
    stemFacetShape.moveTo(-1.05, -1.45);
    stemFacetShape.lineTo(-0.55, -1.45);
    stemFacetShape.lineTo(-0.55, 1.45);
    stemFacetShape.lineTo(-1.05, 1.45);
    stemFacetShape.closePath();

    const gStemFacet = new THREE.ExtrudeGeometry(stemFacetShape, { depth: 0.04, bevelEnabled: true, bevelSize: 0.01, bevelThickness: 0.01 });
    gStemFacet.translate(0, 0, 0.33);

    // Architectural Nexus Joint Node (Hexagonal Chamfered Connector Block)
    const nexusShape = new THREE.Shape();
    nexusShape.moveTo(-0.65, 0.3);
    nexusShape.lineTo(-0.15, 0.3);
    nexusShape.lineTo(0.1, 0.0);
    nexusShape.lineTo(-0.15, -0.3);
    nexusShape.lineTo(-0.65, -0.3);
    nexusShape.lineTo(-0.9, 0.0);
    nexusShape.closePath();

    const gNexusNode = new THREE.ExtrudeGeometry(nexusShape, { depth: 0.73, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02 });
    gNexusNode.translate(0, 0, -0.365);

    // Recessed Warm Sand Architectural Core Blade
    const gCoreBlade = new THREE.BoxGeometry(0.08, 2.4, 0.5);

    return { gStem, gUpper, gLower, gUpperTrim, gLowerTrim, gStemFacet, gNexusNode, gCoreBlade };
  }, []);

  return (
    <group name="kyzyne-k-sculpture" position={[0, 0, 0]}>
      {/* Precision Neutral Architectural Lighting (Soft Ivory & Warm Sand) */}
      <ambientLight intensity={0.45} color="#0A1020" />
      <directionalLight position={[4, 5, 6]} intensity={2.0} color="#F7F5EF" />
      <directionalLight position={[-5, -3, -4]} intensity={1.2} color="#D8C7A3" />
      <pointLight position={[0.4, 0.2, 0.5]} intensity={2.2} distance={4.5} color="#D8C7A3" />
      <pointLight position={[-1.2, -1.0, 0.8]} intensity={1.5} distance={3.5} color="#F7F5EF" />

      {/* Main Structural Vertical Stem */}
      <group name="part-stem" position={[0, 0, 0]}>
        <mesh geometry={kGeometries.gStem} material={f.midnightTitanium} castShadow receiveShadow />
        <mesh geometry={kGeometries.gStemFacet} material={f.softIvoryPlates} castShadow />
      </group>

      {/* Flush Upper Diagonal Arm with Warm Sand Bevel Trim */}
      <group name="part-upper-arm" position={[0, 0, 0]}>
        <mesh geometry={kGeometries.gUpper} material={f.midnightTitanium} castShadow receiveShadow />
        <mesh geometry={kGeometries.gUpperTrim} material={f.warmSandBevel} />
      </group>

      {/* Flush Lower Diagonal Arm with Warm Sand Bevel Trim */}
      <group name="part-lower-arm" position={[0, 0, 0]}>
        <mesh geometry={kGeometries.gLower} material={f.midnightTitanium} castShadow receiveShadow />
        <mesh geometry={kGeometries.gLowerTrim} material={f.warmSandBevel} />
      </group>

      {/* Architectural Nexus Joint Node */}
      <group name="part-nexus-node" position={[0, 0, 0]}>
        <mesh geometry={kGeometries.gNexusNode} material={f.softIvoryPlates} castShadow />
      </group>

      {/* Recessed Warm Sand Architectural Core Blade */}
      <group name="part-core-blade" position={[-0.4, 0, 0]}>
        <mesh geometry={kGeometries.gCoreBlade} material={f.warmSandCore} />
      </group>
    </group>
  );
}
