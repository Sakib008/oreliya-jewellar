'use client';

import Link from 'next/link';
import { Canvas } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere } from '@react-three/drei';
import styles from './CustomizationBanner.module.css';

function MorphingShape() {
    return (
        <Float speed={4} rotationIntensity={1} floatIntensity={2}>
            <Sphere args={[1, 32, 32]} scale={2}>
                <MeshDistortMaterial
                    color="#C9A760"
                    attach="material"
                    distort={0.5}
                    speed={2}
                    roughness={0.2}
                    metalness={1}
                />
            </Sphere>
        </Float>
    );
}

export default function CustomizationBanner() {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <div className={styles.content}>
                    <h2 className={styles.headline}>Design Your Dream Jewelry</h2>
                    <p className={styles.description}>
                        Turn your vision into reality with our bespoke customization service.
                        Create a piece that is uniquely yours.
                    </p>
                    <Link href="/custom-designer" className={styles.ctaBtn}>
                        Start Creating
                    </Link>
                </div>

                <div className={styles.visual}>
                    <Canvas camera={{ position: [0, 0, 5] }}>
                        <ambientLight intensity={0.5} />
                        <directionalLight position={[10, 10, 5]} intensity={1} />
                        <MorphingShape />
                    </Canvas>
                </div>
            </div>
        </section>
    );
}
