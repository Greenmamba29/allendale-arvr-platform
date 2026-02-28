'use client';

import { useEffect, useRef, useState } from 'react';

const m2mNodes = [
  { id: 'sensor', label: 'Sensor Array', desc: 'IMU, LiDAR, Camera', x: 10, y: 15 },
  { id: 'fusion', label: 'Fusion Node', desc: 'Kalman filter pipeline', x: 35, y: 15 },
  { id: 'compute', label: 'Compute Node', desc: 'Spatial processing', x: 60, y: 15 },
  { id: 'render', label: 'Render Node', desc: 'Frame composition', x: 85, y: 15 },
  { id: 'mesh', label: 'Mesh Controller', desc: 'Node orchestration', x: 35, y: 55 },
  { id: 'secure', label: 'Secure Enclave', desc: 'HSM, key mgmt', x: 60, y: 55 },
  { id: 'io', label: 'DMA I/O Bus', desc: 'Zero-copy transfer', x: 10, y: 55 },
  { id: 'display', label: 'Display Driver', desc: 'AR/VR output', x: 85, y: 55 },
];

const connections = [
  ['sensor', 'fusion'],
  ['fusion', 'compute'],
  ['compute', 'render'],
  ['io', 'mesh'],
  ['mesh', 'secure'],
  ['secure', 'display'],
  ['sensor', 'io'],
  ['fusion', 'mesh'],
  ['compute', 'secure'],
  ['render', 'display'],
];

export default function HardwareSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="hardware" className="section-padding relative" ref={sectionRef}>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-dark-700/50 to-transparent" />

      <div className="section-container">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-400 text-xs font-medium mb-4">
            Hardware Integration
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 text-balance">
            Rust Node-Based M2M Communication
          </h2>
          <p className="text-dark-300 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
            Modern machine-to-machine architecture built on Rust nodes. Each hardware
            subsystem communicates through typed, zero-copy message channels &mdash; the
            standard operating code-based architecture for hardware integration into
            the dual-modality content pipeline.
          </p>
        </div>

        {/* Node Diagram */}
        <div className="glass-card p-6 sm:p-8 mb-8">
          <h3 className="text-lg font-semibold text-white mb-6">M2M Node Topology</h3>

          {/* Desktop/Tablet Diagram */}
          <div className="hidden md:block relative" style={{ height: '340px' }} aria-label="M2M node topology diagram showing interconnected hardware nodes">
            {/* Connection Lines SVG */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none" style={{ zIndex: 0 }} aria-hidden="true">
              {connections.map(([from, to], i) => {
                const fromNode = m2mNodes.find(n => n.id === from)!;
                const toNode = m2mNodes.find(n => n.id === to)!;
                const x1 = fromNode.x + 5;
                const y1 = fromNode.y + 15;
                const x2 = toNode.x + 5;
                const y2 = toNode.y + 15;
                return (
                  <g key={`${from}-${to}`}>
                    <line
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke="rgba(51, 136, 255, 0.15)"
                      strokeWidth="0.3"
                      vectorEffect="non-scaling-stroke"
                    />
                    {/* Animated data packet */}
                    <circle r="0.8" fill="rgba(51, 136, 255, 0.6)">
                      <animateMotion
                        dur={`${2 + i * 0.3}s`}
                        repeatCount="indefinite"
                        path={`M${x1},${y1} L${x2},${y2}`}
                      />
                    </circle>
                  </g>
                );
              })}
            </svg>

            {/* Node Cards */}
            {m2mNodes.map((node, i) => (
              <div
                key={node.id}
                className={`absolute transition-all duration-700 ${
                  isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
                }`}
                style={{
                  left: `${node.x}%`,
                  top: `${node.y}%`,
                  width: '18%',
                  transitionDelay: `${i * 80}ms`,
                  zIndex: 10,
                }}
              >
                <div className="bg-dark-800/80 backdrop-blur-sm border border-dark-600/50 rounded-xl p-2 md:p-3 hover:border-primary-500/40 transition-all duration-300 hover:shadow-lg hover:shadow-primary-500/10">
                  <div className="flex items-center gap-1.5 md:gap-2 mb-1">
                    <div
                      className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-accent-400 flex-shrink-0"
                      style={{
                        animation: `nodeGlow 2s ease-in-out infinite`,
                        animationDelay: `${i * 200}ms`,
                      }}
                      aria-hidden="true"
                    />
                    <span className="text-[10px] md:text-xs font-semibold text-white truncate">{node.label}</span>
                  </div>
                  <span className="text-[9px] md:text-[10px] text-dark-500 font-mono">{node.desc}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile: Grid View */}
          <div className="md:hidden grid grid-cols-2 gap-2 sm:gap-3">
            {m2mNodes.map((node, i) => (
              <div
                key={node.id}
                className={`bg-dark-800/80 border border-dark-600/50 rounded-xl p-3 transition-all duration-500 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <div className="flex items-center gap-2 mb-1">
                  <div
                    className="w-2 h-2 rounded-full bg-accent-400 flex-shrink-0"
                    style={{ animation: `nodeGlow 2s ease-in-out infinite`, animationDelay: `${i * 200}ms` }}
                    aria-hidden="true"
                  />
                  <span className="text-xs font-semibold text-white">{node.label}</span>
                </div>
                <span className="text-[10px] text-dark-500 font-mono">{node.desc}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Rust M2M Code */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="glass-card p-6 sm:p-8">
            <h3 className="text-base font-semibold text-white mb-4">Rust Node Communication</h3>
            <div className="code-block">
              <pre className="text-xs sm:text-sm">
                <code className="text-dark-300">
{`// GrahmOS M2M Node — Rust Implementation
use grahmos_mesh::{Node, Channel, Message};

/// Hardware node in the M2M mesh topology
pub struct HardwareNode<T: Message> {
    id: NodeId,
    channels: Vec<Channel<T>>,
    dma_buffer: DmaRingBuffer,
    state: AtomicNodeState,
}

impl<T: Message + Send + 'static> Node for HardwareNode<T> {
    /// Zero-copy message dispatch via DMA ring buffer
    async fn dispatch(&self, msg: T) -> Result<()> {
        // Write directly to DMA-mapped memory
        let slot = self.dma_buffer.claim_slot().await?;
        slot.write_message(&msg);

        // Notify downstream nodes via interrupt
        for channel in &self.channels {
            channel.signal(slot.offset()).await?;
        }

        self.state.store(NodeState::Active, Ordering::Release);
        Ok(())
    }

    /// Process inbound messages from peer nodes
    async fn receive(&self) -> Result<T> {
        let slot = self.dma_buffer.await_slot().await?;
        let msg = slot.read_message::<T>()?;
        slot.release();
        Ok(msg)
    }
}`}
                </code>
              </pre>
            </div>
          </div>

          <div className="glass-card p-6 sm:p-8">
            <h3 className="text-base font-semibold text-white mb-4">Dual-Modality Hardware Pipeline</h3>
            <div className="code-block">
              <pre className="text-xs sm:text-sm">
                <code className="text-dark-300">
{`// Hardware → Dual Modality Content Pipeline
pub struct DualModalityPipeline {
    sensor_node: HardwareNode<SensorData>,
    fusion_node: HardwareNode<FusedFrame>,
    ar_renderer: ArRenderNode,
    vr_renderer: VrRenderNode,
}

impl DualModalityPipeline {
    pub async fn run(&mut self) -> Result<()> {
        loop {
            // 1. Ingest raw sensor data via DMA
            let raw = self.sensor_node.receive().await?;

            // 2. Fuse IMU + LiDAR + camera streams
            let fused = self.fusion_node
                .process(raw)
                .await?;

            // 3. Fork into AR and VR render paths
            tokio::join!(
                self.ar_renderer.submit(fused.ar_view()),
                self.vr_renderer.submit(fused.vr_view()),
            );

            // 4. Telemetry broadcast to mesh
            self.sensor_node.dispatch(
                TelemetryEvent::frame_complete(fused.ts)
            ).await?;
        }
    }
}`}
                </code>
              </pre>
            </div>
          </div>
        </div>

        {/* Hardware Specs */}
        <div className="mt-6 sm:mt-8 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {[
            { label: 'M2M Latency', value: '<1.8ms', desc: 'Node-to-node round trip' },
            { label: 'DMA Throughput', value: '12 GB/s', desc: 'Zero-copy transfer rate' },
            { label: 'Mesh Nodes', value: '256 max', desc: 'Per deployment cluster' },
            { label: 'Interrupt Jitter', value: '<50ns', desc: 'Deterministic response' },
          ].map((spec) => (
            <div key={spec.label} className="glass-card p-3 sm:p-4 text-center">
              <div className="text-lg sm:text-xl md:text-2xl font-bold gradient-text mb-1">{spec.value}</div>
              <div className="text-xs sm:text-sm font-medium text-white mb-0.5">{spec.label}</div>
              <div className="text-[10px] sm:text-xs text-dark-500">{spec.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
