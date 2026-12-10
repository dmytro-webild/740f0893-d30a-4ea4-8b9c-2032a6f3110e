import { useMemo } from "react";
import * as THREE from "three";
import { useParts } from "@/components/kit/codeModel";

export default function KyzyneSculpturalK() {
  const f = useParts(
    () => ({
      titanium: new THREE.MeshPhysicalMaterial({
        name: "titanium",
        color: new THREE.Color("#0E1420"),
        metalness: 0.95,
        roughness: 0.16,
        clearcoat: 0.85,
        clearcoatRoughness: 0.1,
        reflectivity: 0.9,
      }),
      champagneAccent: new THREE.MeshStandardMaterial({
        name: "champagneAccent",
        color: new THREE.Color("#D8C7A3"),
        metalness: 0.9,
        roughness: 0.22,
      }),
      obsidianBase: new THREE.MeshStandardMaterial({
        name: "obsidianBase",
        color: new THREE.Color("#080C14"),
        metalness: 0.85,
        roughness: 0.3,
      }),
    }),
    []
  );

  const kGeometries = useMemo(() => {
    // Symmetrical, mathematically precise 2D 'K' shape
    // Bounding box: X in [-1.00, 1.00], Y in [-1.50, 1.50]
    const kShape = new THREE.Shape();
    kShape.moveTo(-1.0, 1.5); // Stem top-left
    kShape.lineTo(-0.55, 1.5); // Stem top-right
    kShape.lineTo(-0.55, 0.45); // Upper arm inner root on stem
    kShape.lineTo(0.5, 1.5); // Upper arm top-left tip
    kShape.lineTo(1.0, 1.5); // Upper arm top-right tip
    kShape.lineTo(-0.45, 0.0); // Center crotch pivot
    kShape.lineTo(1.0, -1.5); // Lower arm bottom-right tip
    kShape.lineTo(0.5, -1.5); // Lower arm bottom-left tip
    kShape.lineTo(-0.55, -0.45); // Lower arm inner root on stem
    kShape.lineTo(-0.55, -1.5); // Stem bottom-right
    kShape.lineTo(-1.0, -1.5); // Stem bottom-left
    kShape.closePath();

    const extrudeOpts = {
      depth: 0.5,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 1,
      bevelSize: 0.04,
      bevelThickness: 0.04,
    };

    const gMonolith = new THREE.ExtrudeGeometry(kShape, extrudeOpts);
    gMonolith.center();

    // Symmetrical inset accent plate for front/back architectural detail
    const kInsetShape = new THREE.Shape();
    kInsetShape.moveTo(-0.96, 1.44);
    kInsetShape.lineTo(-0.59, 1.44);
    kInsetShape.lineTo(-0.59, 0.41);
    kInsetShape.lineTo(0.48, 1.44);
    kInsetShape.lineTo(0.94, 1.44);
    kInsetShape.lineTo(-0.42, 0.0);
    kInsetShape.lineTo(0.94, -1.44);
    kInsetShape.lineTo(0.48, -1.44);
    kInsetShape.lineTo(-0.59, -0.41);
    kInsetShape.lineTo(-0.59, -1.44);
    kInsetShape.lineTo(-0.96, -1.44);
    kInsetShape.closePath();

    const gInsetFront = new THREE.ExtrudeGeometry(kInsetShape, {
      depth: 0.02,
      bevelEnabled: true,
      bevelSegments: 2,
      bevelSize: 0.015,
      bevelThickness: 0.015,
    });
    gInsetFront.center();

    return { gMonolith, gInsetFront };
  }, []);

  return (
    <group name="kyzyne-k-sculpture" position={[0, 0, 0]}>
      {/* Precision Controlled Warm Architectural Lighting */}
      <ambientLight intensity={0.5} color="#0E121B" />
      <directionalLight position={[5, 6, 6]} intensity={2.0} color="#FFF8EE" />
      <directionalLight position={[-5, -4, -4]} intensity={1.2} color="#E8DFD1" />
      <pointLight position={[0, 0, 3]} intensity={1.5} distance={6} color="#E5D7B8" />

      {/* Main Symmetrical Monolithic 'K' Sculpture */}
      <group name="part-monolith-k" position={[0, 0, 0]}>
        <mesh geometry={kGeometries.gMonolith} material={f.titanium} castShadow receiveShadow />
      </group>

      {/* Front Symmetrical Champagne Inlay Detail */}
      <group name="part-inset-front" position={[0, 0, 0.26]}>
        <mesh geometry={kGeometries.gInsetFront} material={f.champagneAccent} castShadow receiveShadow />
      </group>

      {/* Back Symmetrical Champagne Inlay Detail */}
      <group name="part-inset-back" position={[0, 0, -0.26]}>
        <mesh geometry={kGeometries.gInsetFront} material={f.champagneAccent} castShadow receiveShadow />
      </group>
    </group>
  );
}
