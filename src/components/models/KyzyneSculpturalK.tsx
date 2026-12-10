import { useMemo } from "react";
import * as THREE from "three";
import { useParts } from "@/components/kit/codeModel";

export default function KyzyneSculpturalK() {
  const f = useParts(
    () => ({
      titanium: new THREE.MeshPhysicalMaterial({
        name: "titanium",
        color: new THREE.Color("#0E1420"),
        metalness: 0.94,
        roughness: 0.15,
        clearcoat: 0.95,
        clearcoatRoughness: 0.05,
        reflectivity: 0.92,
      }),
      champagneAccent: new THREE.MeshStandardMaterial({
        name: "champagneAccent",
        color: new THREE.Color("#D8C7A3"),
        metalness: 0.92,
        roughness: 0.18,
      }),
    }),
    []
  );

  const kGeometries = useMemo(() => {
    // Symmetrical, mathematically precise 2D 'K' contour
    const kShape = new THREE.Shape();
    kShape.moveTo(-0.95, 1.5); // Stem Top-Left
    kShape.lineTo(-0.4, 1.5); // Stem Top-Right
    kShape.lineTo(-0.4, 0.68); // Upper Arm Upper Junction
    kShape.lineTo(0.537, 1.5); // Upper Arm Top-Left Tip
    kShape.lineTo(1.364, 1.5); // Upper Arm Top-Right Tip
    kShape.lineTo(-0.35, 0.0); // Center Crotch Vertex
    kShape.lineTo(1.364, -1.5); // Lower Arm Bottom-Right Tip
    kShape.lineTo(0.537, -1.5); // Lower Arm Bottom-Left Tip
    kShape.lineTo(-0.4, -0.68); // Lower Arm Lower Junction
    kShape.lineTo(-0.4, -1.5); // Stem Bottom-Right
    kShape.lineTo(-0.95, -1.5); // Stem Bottom-Left
    kShape.closePath();

    // Solid monolithic 3D extruded sculpture
    const extrudeOpts = {
      depth: 0.48,
      bevelEnabled: true,
      bevelSegments: 6,
      steps: 1,
      bevelSize: 0.045,
      bevelThickness: 0.045,
      curveSegments: 32,
    };

    const gMonolith = new THREE.ExtrudeGeometry(kShape, extrudeOpts);
    gMonolith.center();

    // Symmetrical inset face plate for refined metallic contrast
    const kInsetShape = new THREE.Shape();
    kInsetShape.moveTo(-0.91, 1.44);
    kInsetShape.lineTo(-0.44, 1.44);
    kInsetShape.lineTo(-0.44, 0.64);
    kInsetShape.lineTo(0.51, 1.44);
    kInsetShape.lineTo(1.3, 1.44);
    kInsetShape.lineTo(-0.33, 0.0);
    kInsetShape.lineTo(1.3, -1.44);
    kInsetShape.lineTo(0.51, -1.44);
    kInsetShape.lineTo(-0.44, -0.64);
    kInsetShape.lineTo(-0.44, -1.44);
    kInsetShape.lineTo(-0.91, -1.44);
    kInsetShape.closePath();

    const gInsetFront = new THREE.ExtrudeGeometry(kInsetShape, {
      depth: 0.015,
      bevelEnabled: true,
      bevelSegments: 3,
      bevelSize: 0.012,
      bevelThickness: 0.012,
      curveSegments: 32,
    });
    gInsetFront.center();

    return { gMonolith, gInsetFront };
  }, []);

  return (
    <group name="kyzyne-k-sculpture" position={[0, 0, 0]}>
      {/* Main Symmetrical Monolithic 'K' Sculpture */}
      <group name="part-monolith-k" position={[0, 0, 0]}>
        <mesh geometry={kGeometries.gMonolith} material={f.titanium} castShadow receiveShadow />
      </group>

      {/* Front Symmetrical Champagne Inlay Detail */}
      <group name="part-inset-front" position={[0, 0, 0.248]}>
        <mesh geometry={kGeometries.gInsetFront} material={f.champagneAccent} castShadow receiveShadow />
      </group>

      {/* Back Symmetrical Champagne Inlay Detail */}
      <group name="part-inset-back" position={[0, 0, -0.248]}>
        <mesh geometry={kGeometries.gInsetFront} material={f.champagneAccent} castShadow receiveShadow />
      </group>
    </group>
  );
}
