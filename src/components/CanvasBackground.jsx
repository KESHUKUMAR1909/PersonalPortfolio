import { useRef, useMemo, useContext } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Points, PointMaterial, Float, Stars } from '@react-three/drei'
import * as random from 'maath/random/dist/maath-random.esm'
import { ThemeContext } from '../App'

function Particles(props) {
    const ref = useRef()
    const { theme } = useContext(ThemeContext)
    const sphere = useMemo(() => random.inSphere(new Float32Array(5000), { radius: 1.5 }), [])

    useFrame((state, delta) => {
        ref.current.rotation.x -= delta / 10
        ref.current.rotation.y -= delta / 15
    })

    return (
        <group rotation={[0, 0, Math.PI / 4]}>
            <Points ref={ref} positions={sphere} stride={3} frustumCulled {...props}>
                <PointMaterial
                    transparent
                    color={theme === 'dark' ? '#00f2fe' : '#007bff'}
                    size={0.005}
                    sizeAttenuation={true}
                    depthWrite={false}
                />
            </Points>
        </group>
    )
}

function FloatingShapes() {
    const { theme } = useContext(ThemeContext)
    const color = theme === 'dark' ? '#f093fb' : '#0056b3'

    return (
        <>
            <Float speed={2} rotationIntensity={1} floatIntensity={2}>
                <mesh position={[-2, 2, -5]}>
                    <octahedronGeometry args={[0.5, 0]} />
                    <meshStandardMaterial color={color} wireframe />
                </mesh>
            </Float>
            <Float speed={3} rotationIntensity={2} floatIntensity={1}>
                <mesh position={[3, -1, -4]}>
                    <torusGeometry args={[0.4, 0.1, 16, 100]} />
                    <meshStandardMaterial color={color} wireframe />
                </mesh>
            </Float>
        </>
    )
}

const CanvasBackground = () => {
    return (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: -1, pointerEvents: 'none' }}>
            <Canvas camera={{ position: [0, 0, 1] }}>
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} />
                <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
                <Particles />
                <FloatingShapes />
            </Canvas>
        </div>
    )
}

export default CanvasBackground
