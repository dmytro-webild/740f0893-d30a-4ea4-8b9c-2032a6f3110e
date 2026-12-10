import { useMemo } from "react";
import * as THREE from "three";
import { useParts } from "@/components/kit/codeModel";

export default function KyzyneSculpturalK() {
  const f = useParts(
    () => ({
      titanium: new THREE.MeshPhysicalMaterial({
        name: "titanium",
        color: new THREE.Color("#1E232B"),
        metalness: 0.88,
        roughness: 0.22,
        clearcoat: 0.6,
        clearcoatRoughness: 0.1,
      }),
      champagneBevel: new THREE.MeshStandardMaterial({
        name: "champagneBevel",
        color: new THREE.Color("#CBB68A"),
        metalness: 0.95,
        roughness: 0.18,
      }),
      cyanCore: new THREE.MeshStandardMaterial({
        name: "cyanCore",
        color: new THREE.Color("#83E7F2"),
        emissive: new THREE.Color("#83E7F2"),
        emissiveIntensity: 0.6,
        roughness: 0.2,
      }),
      graphiteBase: new THREE.MeshStandardMaterial({
        name: "graphiteBase",
        color: new THREE.Color("#0E1116"),
        metalness: 0.7,
        roughness: 0.35,
      }),
    }),
    []
  );

  const kShapes = useMemo(() => {
    // 1. Stem Shape
    const stemShape = new THREE.Shape();
    stemShape.moveTo(-1.2, -1.5);
    stemShape.lineTo(-0.4, -1.5);
    stemShape.lineTo(-0.4, 1.5);
    stemShape.lineTo(-1.2, 1.5);
    stemShape.closePath();

    // 2. Upper Arm Shape
    const upperShape = new THREE.Shape();
    upperShape.moveTo(-0.4, -0.1);
    upperShape.lineTo(1.3, 1.5);
    upperShape.lineTo(1.6, 1.2);
    upperShape.lineTo(-0.1, -0.4);
    upperShape.closePath();

    // 3. Lower Arm Shape
    const lowerShape = new THREE.Shape();
    lowerShape.moveTo(-0.25, -0.25);
    lowerShape.lineTo(1.4, -1.5);
    lowerShape.lineTo(0.9, -1.5);
    lowerShape.lineTo(-0.4, -0.65);
    lowerShape.closePath();

    // Bevel settings for architectural luxury feel
    const extrudeOpts = {
      depth: 0.7,
      bevelEnabled: true,
      bevelSegments: 6,
      steps: 2,
      bevelSize: 0.06,
      bevelThickness: 0.06,
    };

    const gStem = new THREE.ExtrudeGeometry(stemShape, extrudeOpts);
    gStem.center();

    const gUpper = new THREE.ExtrudeGeometry(upperShape, extrudeOpts);
    gUpper.center();

    const gLower = new THREE.ExtrudeGeometry(lowerShape, extrudeOpts);
    gLower.center();

    // Bevel highlight trim strips (champagne edge)
    const champStripShape = new THREE.Shape();
    champStripShape.moveTo(0, 0);
    champStripShape.lineTo(0.04, 0.04);
    champStripShape.lineTo(1.8, 1.5);
    champStripShape.lineTo(1.74, 1.5);
    champStripShape.closePath();
    const gChampStrip = new THREE.ExtrudeGeometry(champStripShape, { depth: 0.72, bevelEnabled: false });
    gChampStrip.center();

    // Cyan inner glow core block
    const gCyanCore = new THREE.BoxGeometry(0.12, 1.4, 0.5);

    return { gStem, gUpper, gLower, gChampStrip, gCyanCore };
  }, []);

  return (
    <group name="kyzyne-k-sculpture" position={[0, 0, 0]}>
      {/* Lights for the champagne edge reflections and cyan ambient light */}
      <directionalLight position={[3, 4, 5]} intensity={1.5} color="#F3F0E9" />
      <directionalLight position={[-4, -2, -3]} intensity={0.8} color="#CBB68A" />
      <pointLight position={[0.2, 0, 0.4]} intensity={2.2} distance={3} color="#83E7F2" />

      {/* Main Structural K Parts */}
      <group name="part-stem" position={[-0.7, 0, 0]}>
        <mesh geometry={kShapes.gStem} material={f.titanium} castShadow receiveShadow />
      </group>

      <group name="part-upper-arm" position={[0.5, 0.65, 0.02]}>
        <mesh geometry={kShapes.gUpper} material={f.titanium} castShadow receiveShadow />
        <mesh geometry={kShapes.gChampStrip} material={f.champagneBevel} position={[-0.05, 0.02, 0.01]} />
      </group>

      <group name="part-lower-arm" position={[0.45, -0.75, -0.02]}>
        <mesh geometry={kShapes.gLower} material={f.titanium} castShadow receiveShadow />
      </group>

      {/* Inner Recess Cyan Light Core */}
      <group name="part-cyan-core" position={[-0.15, -0.05, 0]}>
        <mesh geometry={kShapes.gCyanCore} material={f.cyanCore} />
      </group>
    </group>
  );
}
