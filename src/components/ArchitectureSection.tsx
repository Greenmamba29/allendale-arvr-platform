'use client';

export default function ArchitectureSection() {
  return (
    <section id="architecture" className="section-padding relative">
      {/* Subtle divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-dark-700/50 to-transparent" />

      <div className="section-container">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-400 text-xs font-medium mb-4">
            System Architecture
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 text-balance">
            Dual-Modality Architecture
          </h2>
          <p className="text-dark-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            A unified codebase serving both augmented and virtual reality through a
            shared scene graph, with hardware-level optimizations for each modality.
          </p>
        </div>

        {/* Architecture Diagram */}
        <div className="glass-card p-6 sm:p-8 lg:p-10 mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Left: Layer Stack */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white mb-6">System Layer Stack</h3>
              {[
                {
                  layer: 'Application Layer',
                  desc: 'Spatial apps, scene SDK, developer APIs',
                  color: 'from-primary-500/20 to-primary-600/20',
                  border: 'border-primary-500/30',
                },
                {
                  layer: 'Rendering Engine',
                  desc: 'Dual-mode pipeline: AR overlay + VR immersion',
                  color: 'from-primary-400/15 to-accent-500/15',
                  border: 'border-primary-400/25',
                },
                {
                  layer: 'Scene Graph Runtime',
                  desc: 'Shared state, physics, spatial anchors',
                  color: 'from-accent-500/15 to-accent-600/15',
                  border: 'border-accent-500/25',
                },
                {
                  layer: 'GrahmOS Kernel',
                  desc: 'Rust runtime, scheduler, memory manager',
                  color: 'from-accent-400/10 to-primary-500/10',
                  border: 'border-accent-400/20',
                },
                {
                  layer: 'Hardware Abstraction',
                  desc: 'Sensor fusion, DMA I/O, secure enclave',
                  color: 'from-dark-700/30 to-dark-800/30',
                  border: 'border-dark-600/30',
                },
                {
                  layer: 'M2M Communication',
                  desc: 'Rust node mesh, zero-copy IPC, telemetry',
                  color: 'from-dark-800/40 to-dark-900/40',
                  border: 'border-dark-600/20',
                },
              ].map((item, i) => (
                <div
                  key={item.layer}
                  className={`relative bg-gradient-to-r ${item.color} border ${item.border} rounded-xl p-4 transition-all duration-300 hover:scale-[1.02]`}
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm font-semibold text-white">{item.layer}</div>
                      <div className="text-xs text-dark-400 mt-0.5">{item.desc}</div>
                    </div>
                    <div className="text-xs text-dark-500 font-mono">L{i}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Right: Data Flow */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-6">Dual-Modality Data Flow</h3>
              <div className="code-block text-[10px] sm:text-xs md:text-sm" role="img" aria-label="Architecture diagram showing data flow from Application Layer through AR and VR apps, unified scene graph, rendering pipeline, GrahmOS Rust kernel, down to the hardware and M2M layer">
                <pre className="text-dark-300 whitespace-pre overflow-x-auto" aria-hidden="true">
                  <code>{`┌──────────────────────────────┐
│     Application Layer        │
│  ┌─────────┐  ┌───────────┐  │
│  │ AR Apps │  │  VR Apps  │  │
│  └────┬────┘  └─────┬─────┘  │
│       │             │        │
│  ┌────▼─────────────▼─────┐  │
│  │  Unified Scene Graph   │  │
│  │  ┌───────────────────┐ │  │
│  │  │ Shared World State│ │  │
│  │  └───────────────────┘ │  │
│  └────────────┬───────────┘  │
│               │              │
│  ┌────────────▼───────────┐  │
│  │   Rendering Pipeline   │  │
│  │  ┌──────┐  ┌────────┐  │  │
│  │  │ AR   │  │  VR    │  │  │
│  │  │Render│  │ Render │  │  │
│  │  └──┬───┘  └───┬────┘  │  │
│  └─────┼──────────┼───────┘  │
│        │          │          │
│  ┌─────▼──────────▼───────┐  │
│  │   GrahmOS Rust Kernel  │  │
│  │  • Scheduler           │  │
│  │  • Memory Manager      │  │
│  │  • Sensor Fusion       │  │
│  └────────────┬───────────┘  │
│               │              │
│  ┌────────────▼───────────┐  │
│  │  Hardware / M2M Layer  │  │
│  │  Rust Node Mesh        │  │
│  └────────────────────────┘  │
└──────────────────────────────┘`}</code>
                </pre>
              </div>
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-dark-800/50 rounded-xl p-3 sm:p-4 border border-dark-700/30">
                  <div className="text-xs font-semibold text-primary-400 mb-1">AR Mode</div>
                  <div className="text-xs text-dark-400 leading-relaxed">
                    Pass-through camera feed with spatial anchored overlays. Real-world
                    occlusion and lighting estimation.
                  </div>
                </div>
                <div className="bg-dark-800/50 rounded-xl p-3 sm:p-4 border border-dark-700/30">
                  <div className="text-xs font-semibold text-accent-400 mb-1">VR Mode</div>
                  <div className="text-xs text-dark-400 leading-relaxed">
                    Full environment immersion with 6DoF tracking. Foveated rendering
                    and adaptive quality scaling.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Code Example */}
        <div className="glass-card p-6 sm:p-8">
          <h3 className="text-lg font-semibold text-white mb-4">GrahmOS Dual-Modality Runtime Interface</h3>
          <div className="code-block">
            <pre className="text-xs sm:text-sm">
              <code className="text-dark-300">
{`// GrahmOS Dual-Modality Runtime — Rust Core
pub struct GrahmRuntime {
    scene_graph: Arc<RwLock<SceneGraph>>,
    render_mode: RenderModality,
    m2m_mesh: NodeMesh,
}

pub enum RenderModality {
    AugmentedReality { passthrough: CameraFeed, anchors: Vec<SpatialAnchor> },
    VirtualReality { environment: VrEnvironment, tracking: SixDofState },
    DualMode { ar: ArContext, vr: VrContext, active: ModalitySelector },
}

impl GrahmRuntime {
    /// Hot-switch between AR and VR with zero scene graph teardown
    pub async fn switch_modality(&mut self, target: RenderModality) -> Result<()> {
        let scene = self.scene_graph.read().await;
        let state_snapshot = scene.capture_state();

        self.render_mode = target;
        self.render_mode.restore_state(state_snapshot)?;

        // Broadcast modality change across the M2M mesh
        self.m2m_mesh.broadcast(MeshEvent::ModalitySwitch {
            new_mode: self.render_mode.id(),
            timestamp: Instant::now(),
        }).await
    }
}`}
              </code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
