import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import { useRef } from 'react';
import { Group } from 'three';
import type { Sabor } from '../types';

// Definimos las rutas de los modelos 3D
const modelos: Record<Sabor, string> = {
  chocolate: '/chocolate.glb', 
  vainilla: '/Ice Cream.glb',
};

// Definimos la escala para cada modelo individualmente
const escalas: Record<Sabor, [number, number, number]> = {
  chocolate: [8.5, 8.5, 8.5],
  vainilla: [2.5, 2.5, 2.5],
};

function HeladoModel({ sabor }: { sabor: Sabor }) {
  const ref = useRef<Group>(null!);
  const { scene } = useGLTF(modelos[sabor]);
  const escala = escalas[sabor];

  useFrame(() => {
    if (ref.current) {
      ref.current.rotation.y += 0.01;
    }
  });

  return (
    <primitive 
      object={scene.clone()} 
      ref={ref} 
      scale={escala} 
      // Agrega o modifica esta línea para subir el helado
      position={[-0.1, 1, -0]} 
    />
  );
}

function Helado({ sabor }: { sabor: Sabor }) {
  return (
    <Canvas style={{ background: '#e0f7fa' }}>
      <ambientLight intensity={1} />
      <directionalLight position={[20, 10, 5]} intensity={2} castShadow />
      <pointLight position={[ 5, -1, -0.2]} intensity={1} />
      <directionalLight position={[-10, -10, -5]} intensity={0.5} />
      <HeladoModel sabor={sabor} />
    </Canvas>
  );
}

export default Helado;