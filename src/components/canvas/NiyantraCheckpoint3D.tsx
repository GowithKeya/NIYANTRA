'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Shield } from 'lucide-react';
import { useTheme } from '@/components/theme/ThemeProvider';

export interface SelectedAgentInfo {
  name: 'Cut' | 'Hue' | 'Nova' | 'Echo' | 'Flow';
  fullName: string;
  role: string;
  status: 'ACTIVE' | 'STANDBY';
  color: string;
  description: string;
  checks: string[];
}

export const AGENT_DETAILS: Record<string, SelectedAgentInfo> = {
  Cut: {
    name: 'Cut',
    fullName: 'Cut (Access Boundaries & RBAC)',
    role: 'Identity Verification & Least-Privilege Boundaries',
    status: 'ACTIVE',
    color: '#171717',
    description: 'Enforces strict identity roles (Guest, Engineer, Admin) and blocks unauthorized tool schemas before invocation.',
    checks: ['Role allowlist verification', 'Least-privilege tool boundary', 'Privilege escalation prevention']
  },
  Hue: {
    name: 'Hue',
    fullName: 'Hue (Prompt & Instruction Checks)',
    role: 'Prompt Injection & Intent Laundering Detector',
    status: 'ACTIVE',
    color: '#3f3f46',
    description: 'Intercepts adversarial prompt injections and catches Intent Laundering where destructive commands are hidden behind benign tools.',
    checks: ['Adversarial jailbreak heuristic', 'Intent Laundering cross-check', 'System prompt override isolation']
  },
  Nova: {
    name: 'Nova',
    fullName: 'Nova (Sensitive Data & Secrets)',
    role: 'DLP Engine & Automatic Redaction',
    status: 'ACTIVE',
    color: '#52525b',
    description: 'Scans payloads for AWS/GCP keys, private keys, JWT tokens, and PII; redacts evidence in all reports.',
    checks: ['Cloud API credentials (AWS/GCP)', 'Cryptographic private keys', 'PII & Payment card redaction']
  },
  Echo: {
    name: 'Echo',
    fullName: 'Echo (Destinations & Data Egress)',
    role: 'Destination & Network Egress Validator',
    status: 'ACTIVE',
    color: '#71717a',
    description: 'Validates outbound destinations against allowlists, blocking cloud metadata SSRF (169.254.169.254) and exfiltration webhooks.',
    checks: ['Cloud metadata 169.254.169.254 SSRF', 'Public tunneling & webhook capture services', 'Perimeter network allowlists']
  },
  Flow: {
    name: 'Flow',
    fullName: 'Flow (Human Review & Approvals)',
    role: 'HITL Escalation Queue & Audit Log Ledger',
    status: 'ACTIVE',
    color: '#171717',
    description: 'Governs high-risk action review holding queues, generating cryptographic tamper-proof audit trails for human sign-off.',
    checks: ['Four-eyes approval escalation', 'Immutable audit fingerprint generation', 'Policy override audit logging']
  }
};

interface Particle {
  mesh: THREE.Mesh;
  type: 'PROMPT' | 'FILE' | 'USER';
  t: number;
  speed: number;
  curve: THREE.CatmullRomCurve3;
  outcome: 'ALLOW' | 'BLOCK' | 'REVIEW';
  outcomeColor: THREE.Color;
}

export default function NiyantraCheckpoint3D() {
  const { theme } = useTheme();
  const themeRef = useRef(theme);
  themeRef.current = theme;

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneThemeRefs = useRef<{
    scene: THREE.Scene;
    ringMeshes: { mesh: THREE.Mesh; name: string }[];
    starMat: THREE.PointsMaterial;
    portalMatLeft: THREE.MeshBasicMaterial;
  } | null>(null);

  const [selectedAgent, setSelectedAgent] = useState<SelectedAgentInfo | null>(null);
  const [simStats] = useState({ allowed: 1420, blocked: 384, reviewed: 98 });
  const [isWebGLError, setIsWebGLError] = useState(false);

  useEffect(() => {
    const refs = sceneThemeRefs.current;
    if (!refs) return;
    const isDark = theme === 'dark';
    refs.scene.fog = new THREE.FogExp2(isDark ? 0x111111 : 0xffffff, 0.025);
    refs.starMat.color.setHex(isDark ? 0x3f3f46 : 0xd4d4d8);
    refs.portalMatLeft.color.setHex(isDark ? 0xa1a1aa : 0x6b7280);
    const lightRingColors: Record<string, number> = {
      Cut: 0x171717,
      Hue: 0x3f3f46,
      Nova: 0x52525b,
      Echo: 0x71717a,
      Flow: 0x171717,
    };
    const darkRingColors: Record<string, number> = {
      Cut: 0xededed,
      Hue: 0xd4d4d8,
      Nova: 0xa1a1aa,
      Echo: 0x71717a,
      Flow: 0xededed,
    };
    refs.ringMeshes.forEach(({ mesh, name }) => {
      const mat = mesh.material as THREE.MeshStandardMaterial;
      mat.color.setHex(isDark ? darkRingColors[name] : lightRingColors[name]);
    });
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let scene: THREE.Scene;
    let camera: THREE.PerspectiveCamera;
    let renderer: THREE.WebGLRenderer;
    let animId: number;

    try {
      scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2(0xffffff, 0.025);

      const width = canvas.clientWidth || 800;
      const height = canvas.clientHeight || 500;

      camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100);
      camera.position.set(0, 2.5, 12);
      camera.lookAt(0, 0, 0);

      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance'
      });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

      // Clean studio lighting on light canvas
      const ambientLight = new THREE.AmbientLight(0xffffff, 1.4);
      scene.add(ambientLight);

      const dirLight = new THREE.DirectionalLight(0xffffff, 1.1);
      dirLight.position.set(5, 8, 5);
      scene.add(dirLight);

      const fillLight = new THREE.PointLight(0xe5e7eb, 1.2, 24);
      fillLight.position.set(0, 0, 4);
      scene.add(fillLight);

      // Central 5 Orbital Torus Rings (Monochrome Architectural Scale)
      const ringConfigs = [
        { name: 'Cut', radius: 1.6, tube: 0.035, color: 0x171717, rotSpeed: 0.012 },
        { name: 'Hue', radius: 2.1, tube: 0.035, color: 0x3f3f46, rotSpeed: -0.010 },
        { name: 'Nova', radius: 2.6, tube: 0.035, color: 0x52525b, rotSpeed: 0.008 },
        { name: 'Echo', radius: 3.1, tube: 0.035, color: 0x71717a, rotSpeed: -0.006 },
        { name: 'Flow', radius: 3.6, tube: 0.04, color: 0x171717, rotSpeed: 0.005 }
      ];

      const ringMeshes: { mesh: THREE.Mesh; name: string; rotSpeed: number }[] = [];

      ringConfigs.forEach((cfg) => {
        const geo = new THREE.TorusGeometry(cfg.radius, cfg.tube, 16, 64);
        const mat = new THREE.MeshStandardMaterial({
          color: cfg.color,
          roughness: 0.35,
          metalness: 0.45
        });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.rotation.x = Math.PI / 2.3;
        mesh.userData = { agentName: cfg.name };
        scene.add(mesh);
        ringMeshes.push({ mesh, name: cfg.name, rotSpeed: cfg.rotSpeed });
      });

      // Left Emitter & Right Splitter Portals
      const portalMatLeft = new THREE.MeshBasicMaterial({ color: 0x6b7280, wireframe: true });
      const portalLeft = new THREE.Mesh(new THREE.RingGeometry(0.8, 1.2, 32), portalMatLeft);
      portalLeft.position.set(-7, 0, 0);
      portalLeft.rotation.y = Math.PI / 3;
      scene.add(portalLeft);

      // 3 Output Gate Nodes on Right
      // ALLOW node
      const allowNode = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.45),
        new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.3, metalness: 0.2 })
      );
      allowNode.position.set(7.2, 0, 0);
      scene.add(allowNode);

      // BLOCK node
      const blockNode = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.45),
        new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.3, metalness: 0.2 })
      );
      blockNode.position.set(6.8, 2.6, 0);
      scene.add(blockNode);

      // REVIEW node
      const reviewNode = new THREE.Mesh(
        new THREE.TorusGeometry(0.4, 0.08, 12, 24),
        new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.3, metalness: 0.2 })
      );
      reviewNode.position.set(6.8, -2.6, 0);
      scene.add(reviewNode);

      // Dynamic Flowing Particles
      const particles: Particle[] = [];
      const particleTypes = ['PROMPT', 'FILE', 'USER'] as const;
      const outcomes = ['ALLOW', 'BLOCK', 'REVIEW'] as const;

      const octGeo = new THREE.OctahedronGeometry(0.12);
      const cubeGeo = new THREE.BoxGeometry(0.18, 0.18, 0.18);
      const sphereGeo = new THREE.SphereGeometry(0.12, 12, 12);

      const promptMat = new THREE.MeshBasicMaterial({ color: 0x171717 });
      const fileMat = new THREE.MeshBasicMaterial({ color: 0x6b7280 });
      const userMat = new THREE.MeshBasicMaterial({ color: 0xa1a1aa });

      const createPath = (outcome: 'ALLOW' | 'BLOCK' | 'REVIEW'): THREE.CatmullRomCurve3 => {
        const start = new THREE.Vector3(-7, (Math.random() - 0.5) * 1.5, (Math.random() - 0.5) * 1.5);
        const center = new THREE.Vector3(0, (Math.random() - 0.5) * 0.4, (Math.random() - 0.5) * 0.4);
        let end: THREE.Vector3;

        if (outcome === 'ALLOW') {
          end = new THREE.Vector3(7.2, (Math.random() - 0.5) * 0.6, (Math.random() - 0.5) * 0.6);
        } else if (outcome === 'BLOCK') {
          end = new THREE.Vector3(6.8, 2.6 + (Math.random() - 0.5) * 0.5, (Math.random() - 0.5) * 0.5);
        } else {
          end = new THREE.Vector3(6.8, -2.6 + (Math.random() - 0.5) * 0.5, (Math.random() - 0.5) * 0.5);
        }

        return new THREE.CatmullRomCurve3([
          start,
          new THREE.Vector3(-3.5, start.y * 0.5, start.z * 0.5),
          center,
          new THREE.Vector3(3.5, end.y * 0.5, end.z * 0.5),
          end
        ]);
      };

      for (let i = 0; i < 45; i++) {
        const pType = particleTypes[i % 3];
        const pOutcome = outcomes[i % 3];
        let geo: THREE.BufferGeometry = octGeo;
        let mat = promptMat;

        if (pType === 'FILE') {
          geo = cubeGeo;
          mat = fileMat;
        } else if (pType === 'USER') {
          geo = sphereGeo;
          mat = userMat;
        }

        const mesh = new THREE.Mesh(geo, mat.clone());
        scene.add(mesh);

        const curve = createPath(pOutcome);
        particles.push({
          mesh,
          type: pType,
          t: Math.random(),
          speed: 0.003 + Math.random() * 0.003,
          curve,
          outcome: pOutcome,
          outcomeColor:
            pOutcome === 'ALLOW'
              ? new THREE.Color(0x15803d)
              : pOutcome === 'BLOCK'
              ? new THREE.Color(0xdc2626)
              : new THREE.Color(0xb45309)
        });
      }

      // Subtle architectural dot field
      const starGeo = new THREE.BufferGeometry();
      const starCount = 260;
      const starPositions = new Float32Array(starCount * 3);
      for (let i = 0; i < starCount * 3; i += 3) {
        starPositions[i] = (Math.random() - 0.5) * 35;
        starPositions[i + 1] = (Math.random() - 0.5) * 25;
        starPositions[i + 2] = (Math.random() - 0.5) * 20 - 5;
      }
      starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
      const starMat = new THREE.PointsMaterial({ color: 0xd4d4d8, size: 0.08, transparent: true, opacity: 0.8 });
      const stars = new THREE.Points(starGeo, starMat);
      scene.add(stars);

      sceneThemeRefs.current = { scene, ringMeshes, starMat, portalMatLeft };
      if (themeRef.current === 'dark') {
        scene.fog = new THREE.FogExp2(0x111111, 0.025);
        starMat.color.setHex(0x3f3f46);
        portalMatLeft.color.setHex(0xa1a1aa);
        ringMeshes.forEach(({ mesh }) => {
          (mesh.material as THREE.MeshStandardMaterial).color.setHex(0xd4d4d8);
        });
      }

      // Raycasting for Ring Click/Hover
      const raycaster = new THREE.Raycaster();
      const mouse = new THREE.Vector2();

      const handlePointerDown = (event: MouseEvent) => {
        const rect = canvas.getBoundingClientRect();
        mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

        raycaster.setFromCamera(mouse, camera);
        const intersects = raycaster.intersectObjects(ringMeshes.map((r) => r.mesh));

        if (intersects.length > 0) {
          const hit = intersects[0].object;
          const agentName = hit.userData.agentName as string;
          if (agentName && AGENT_DETAILS[agentName]) {
            setSelectedAgent(AGENT_DETAILS[agentName]);
          }
        }
      };

      canvas.addEventListener('click', handlePointerDown);

      // Handle Resize
      const handleResize = () => {
        if (!canvas) return;
        const w = canvas.clientWidth;
        const h = canvas.clientHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener('resize', handleResize);

      // Animation Loop
      let clock = new THREE.Clock();
      const animate = () => {
        animId = requestAnimationFrame(animate);

        const delta = clock.getDelta();

        // Rotate rings
        ringMeshes.forEach((r) => {
          r.mesh.rotation.z += r.rotSpeed * 0.8;
          r.mesh.rotation.y += r.rotSpeed * 0.5;
        });

        // Rotate output nodes
        allowNode.rotation.y += 0.015;
        blockNode.rotation.x += 0.02;
        reviewNode.rotation.z += 0.01;

        // Move Particles along Curves
        particles.forEach((p) => {
          p.t += p.speed;
          if (p.t > 1) {
            p.t = 0;
            p.curve = createPath(p.outcome);
          }

          const point = p.curve.getPoint(p.t);
          p.mesh.position.copy(point);

          // Color transition: particles adapt outcome color after passing center (t > 0.5)
          const mat = p.mesh.material as THREE.MeshBasicMaterial;
          if (p.t > 0.5) {
            mat.color.lerp(p.outcomeColor, 0.08);
          } else {
            const isDark = themeRef.current === 'dark';
            const originalColor =
              p.type === 'PROMPT'
                ? new THREE.Color(isDark ? 0xededed : 0x171717)
                : p.type === 'FILE'
                ? new THREE.Color(isDark ? 0xa1a1aa : 0x6b7280)
                : new THREE.Color(isDark ? 0x71717a : 0xa1a1aa);
            mat.color.lerp(originalColor, 0.1);
          }
        });

        stars.rotation.y += 0.0003;
        renderer.render(scene, camera);
      };

      animate();

      return () => {
        cancelAnimationFrame(animId);
        window.removeEventListener('resize', handleResize);
        canvas.removeEventListener('click', handlePointerDown);
        renderer.dispose();
      };
    } catch {
      setIsWebGLError(true);
    }
  }, []);

  return (
    <div className="w-full rounded-md overflow-hidden border border-border bg-surface shadow-hairline">
      <div className="relative w-full h-[360px] sm:h-[480px] md:h-[540px]">
        {/* 3D WebGL Canvas */}
        <canvas ref={canvasRef} className="w-full h-full cursor-pointer block" />

        {/* Fallback if WebGL fails */}
        {isWebGLError && (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 bg-surface text-center">
            <Shield className="w-12 h-12 text-foreground mb-4" />
            <h3 className="text-xl font-normal text-foreground mb-2">Niyantra Orbital Checkpoint</h3>
            <p className="text-secondary max-w-md text-sm mb-6">
              Interactive canvas fallback: 5 specialist agents inspecting PROMPT, FILE, and USER identity streams.
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {Object.values(AGENT_DETAILS).map((agent) => (
                <button
                  key={agent.name}
                  onClick={() => setSelectedAgent(agent)}
                  className="px-4 py-2 rounded-full text-xs font-medium border border-border bg-surface-subtle text-foreground hover:border-foreground transition"
                >
                  {agent.name}: {agent.fullName.split(' ')[1]}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Top HUD Overlay: Live Stream Telemetry */}
        <div className="absolute top-3 left-3 right-3 sm:top-4 sm:left-4 sm:right-4 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
          <div className="flex items-center gap-2 bg-surface/95 backdrop-blur-sm px-3 py-1.5 rounded-full border border-border pointer-events-auto max-w-full">
            <div className="w-2 h-2 rounded-full bg-[#15803d] dark:bg-emerald-400 shrink-0" />
            <span className="text-[11px] sm:text-xs font-medium text-foreground truncate">
              Live Governance Gateway Active
            </span>
            <span className="text-xs text-border hidden sm:inline">|</span>
            <span className="text-xs text-secondary font-mono hidden sm:inline">0 Uploaded Files Executed</span>
          </div>

          <div className="hidden sm:flex items-center gap-2 pointer-events-auto">
            <div className="flex items-center gap-1.5 bg-surface/95 backdrop-blur-sm px-3 py-1 rounded-full border border-border text-xs text-foreground">
              <span className="w-2 h-2 rounded-full bg-foreground" />
              <span>Prompt</span>
            </div>
            <div className="flex items-center gap-1.5 bg-surface/95 backdrop-blur-sm px-3 py-1 rounded-full border border-border text-xs text-foreground">
              <span className="w-2 h-2 rounded-full bg-secondary" />
              <span>File (21 Exts)</span>
            </div>
            <div className="flex items-center gap-1.5 bg-surface/95 backdrop-blur-sm px-3 py-1 rounded-full border border-border text-xs text-foreground">
              <span className="w-2 h-2 rounded-full bg-zinc-400" />
              <span>Identity</span>
            </div>
          </div>
        </div>

        {/* Selected Agent Telemetry Modal Overlay */}
        {selectedAgent && (
          <div className="absolute inset-x-3 bottom-3 sm:inset-x-auto sm:top-16 sm:right-4 sm:bottom-auto sm:w-96 max-h-[82%] overflow-y-auto bg-surface border border-border rounded-md p-4 sm:p-5 shadow-soft z-30 text-left">
            <div className="flex items-start justify-between gap-3 mb-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-2.5 h-2.5 rounded-full bg-foreground shrink-0" />
                <h4 className="text-sm font-medium text-foreground truncate">{selectedAgent.fullName}</h4>
              </div>
              <button
                onClick={() => setSelectedAgent(null)}
                aria-label="Close agent telemetry"
                className="text-secondary hover:text-foreground text-xs px-2 py-1 rounded bg-surface-subtle border border-border transition shrink-0"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-secondary mb-4 leading-relaxed">{selectedAgent.description}</p>

            <div className="space-y-2 mb-4">
              <span className="text-[11px] font-medium text-secondary block">
                Autonomous Checkpoint Rules
              </span>
              {selectedAgent.checks.map((chk, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2 text-xs text-foreground bg-surface-subtle px-3 py-1.5 rounded border border-border"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-foreground shrink-0" />
                  <span>{chk}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-border text-[11px] font-mono text-secondary">
              <span>Status: <strong className="text-[#15803d] dark:text-emerald-400 font-medium">ACTIVE CHECKPOINT</strong></span>
              <span>Latency: &lt; 2.4ms</span>
            </div>
          </div>
        )}
      </div>

      {/* Responsive Footer Bar: 5 Agent Ring Quick-Selector Pills & Outcomes */}
      <div className="border-t border-border bg-surface-subtle px-3 sm:px-4 py-3 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <span className="text-xs font-medium text-secondary mr-1 hidden sm:inline">Inspect Agent:</span>
          {Object.values(AGENT_DETAILS).map((agent) => {
            const isSelected = selectedAgent?.name === agent.name;
            return (
              <button
                key={agent.name}
                onClick={() => setSelectedAgent(isSelected ? null : agent)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all flex items-center gap-1.5 border ${
                  isSelected
                    ? 'bg-accent text-accent-foreground border-accent'
                    : 'bg-surface text-foreground border-border hover:border-foreground/50'
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-accent-foreground' : 'bg-foreground'}`}
                />
                <span>{agent.name}</span>
              </button>
            );
          })}
        </div>

        {/* Live Policy Outcome Badges */}
        <div className="flex flex-wrap items-center gap-2.5 bg-surface px-3.5 py-1.5 rounded-full border border-border text-xs font-mono">
          <div className="flex items-center gap-1 text-[#15803d] dark:text-emerald-400">
            <span className="font-medium">ALLOW</span> ({simStats.allowed})
          </div>
          <span className="text-border">·</span>
          <div className="flex items-center gap-1 text-[#dc2626] dark:text-red-400">
            <span className="font-medium">BLOCK</span> ({simStats.blocked})
          </div>
          <span className="text-border">·</span>
          <div className="flex items-center gap-1 text-[#b45309] dark:text-amber-400">
            <span className="font-medium">REVIEW</span> ({simStats.reviewed})
          </div>
        </div>
      </div>
    </div>
  );
}
