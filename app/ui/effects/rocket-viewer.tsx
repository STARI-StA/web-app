'use client'

import { Suspense, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Stage, useGLTF } from '@react-three/drei'
import { MathUtils, Object3D, Object3DEventMap, Vector3, type Group } from 'three'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { partDetails } from '@/lib/static/meridian-parts'

// Exploded view dispersion factor
const fullBlast = 77/69;
const midBlast = 73/69;
const smallBlast = 73/69;

// Type for storing model part data
type Part = {
  name: string,
  id: number,
  obj: Object3D,
  info?: {description: String, cost: String, weight: String, manufacturing: String},
  motion?: {home: Vector3, target: Vector3}
} 

const moveables: Map<String, number> = new Map([
  ["Nosecone", fullBlast], 
  ["Base", smallBlast],
  ["PCB", midBlast],
  ["PCBBolt1", midBlast],
  ["PCBBolt2", midBlast],
  ["Shoulder", smallBlast],
  ["Camera001", smallBlast]
]);

// Categorize parts
function processParts(scene: Group<Object3DEventMap> ): Part[] {
  const parts: Part[] = [];

  scene.traverse(part => {
    let partRec: Part = {
      name: part.name,
      id: part.id,
      info: partDetails.get(part.name),
      obj: part
    };

    const info = partDetails.get(partRec.name);
    if (info !== undefined) {
      partRec.info = info;
    }

    const blastFactor = moveables.get(partRec.name);
    if (blastFactor !== undefined) {
      let initialPos: Vector3 = (part.userData.home ??= part.position.clone());
      let targetPos: Vector3 = new Vector3(0, 0, 0);
      targetPos.y = Math.sign(initialPos.y) * Math.pow(Math.abs(initialPos.y), blastFactor);
      partRec.motion = {home: initialPos, target: targetPos}
    }

    parts.push(partRec);
  });

  return parts;
}

function Model({ onSelect }: { onSelect: (obj: Object3D | null) => void }) {

  const { scene } = useGLTF('/models/rocket.glb')

  const parts: Part[] = useMemo(() => processParts(scene), [scene]);
  const ref = useRef<Group>(null);
  const [exploded, explode] = useState(false);

  useFrame((_, delta) => {
    parts.forEach(part => {
      if (!part.motion) return;
      part.obj.position.y = MathUtils.damp(part.obj.position.y, exploded? part.motion.target.y : part.motion.home.y, 8, delta);
    });
  });

  return (
    <group
      ref={ref}
      onClick={e => {
        e.stopPropagation()
        if (e.delta > 5) return

        let obj: Object3D | null = e.object
        while (obj && !partDetails.has(obj.name)) obj = obj.parent
        onSelect(obj)
      }}

      onPointerOver={() => {explode(true)}}
      onPointerOut={() => {explode(false)}}
    >
      <primitive object={scene} rotation={[Math.PI / 2, 0, 0]}/>
    </group>
  );
}

export default function RocketViewer() {
  const [selected, select] = useState<Object3D | null>(null);
  const info = selected ? partDetails.get(selected.name) : undefined;

  return (
    <div style={{ width: '100%', height: '80vh' }}>
      <Canvas camera={{position: [0, 90, 0], fov: 45 }}>
        <Suspense fallback={null}>
          <directionalLight color="blue" intensity={10} position={[0, -5, 5]} />
          <Stage adjustCamera={false}>
            <Model onSelect={select}/>
          </Stage>
        </Suspense>
        <OrbitControls enablePan={false} maxPolarAngle={(Math.PI / 2) + 0.2} enableRotate={true} minPolarAngle={(Math.PI / 2) - 0.2} minDistance={70} maxDistance={150} dampingFactor={0.05}  enableDamping={true} makeDefault />
      </Canvas>

      <Sheet open={info !== undefined} onOpenChange={open => !open && select(null)}>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>{info?.name}</SheetTitle>
            <SheetDescription>{info?.description}</SheetDescription>
          </SheetHeader>

          {info && (
            <div className="px-4">
              <table className="w-full text-sm">
                <tbody>
                  {[
                    ['Cost', info.cost],
                    ['Weight', info.weight],
                    ['Manufacturing', info.manufacturing],
                  ].map(([label, value]) => (
                    <tr key={label as string} className="border-b">
                      <th scope="row" className="py-2 pr-4 text-left font-medium text-muted-foreground">
                        {label}
                      </th>
                      <td className="py-2 text-right">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </SheetContent>
      </Sheet>
    </div>
  )
}