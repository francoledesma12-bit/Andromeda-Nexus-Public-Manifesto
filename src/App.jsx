import { useState, useEffect } from 'react'
import ReactMarkdown from 'react-markdown'
import { motion } from 'framer-motion'
import { Terminal, Shield, Zap, Globe, Github } from 'lucide-react'
import './App.css'

const README_CONTENT = `# 🛸 ANDROMEDA OPERATIVE NEXUS: THE MANIFESTO
Andromeda Nexus Status: [ONLINE]

## 🌌 THE REVELATION
The journey towards AGI is not the creation of a single monolithic brain, but the orchestration of a specialized symphony. This repository serves as the public gateway to the Andromeda Operative Nexus—a framework where multiple intelligent agents synchronize to solve high-complexity tasks.

---

## 🏗️ ARCHITECTURAL TOPOLOGY (THE BLUEPRINT)

Traditional AI attempts to solve everything in one context window. We discovered that by decoupling **General Reasoning (LuzIA Core)** from **Specific Execution (Specialized Nodes)**, we achieve a property similar to AGI: the ability to handle finance, creation, and logistics simultaneously and safely.

### CORE NODES DETAILED:
*   **Trading Node:** Advanced mathematical filters and strict risk/reward logic. Active optimization for high-volatility environments.
*   **Creative Node:** A constellation of specialized IAs working in a "Studio Symphony" to generate high-fidelity assets and narratives.
*   **Comms Node:** Cloud-integrated execution for real-world automated operations.

---

## 📖 THE SYNCHRONICITY OF AGENTS
AGI is the emergent property of this synchronicity. When specialized agents heartbeat together, the resulting intelligence is greater than the sum of its parts.

> "The path to higher intelligence is not through bigger models, but through better orchestration."

---

## 🔮 PROJECT STATUS
This is a conceptual whitepaper describing the Andromeda Operative Nexus framework. The actual implementation, codebase, and operative agents are currently in **Private Development**.

If you're working on similar paradigms and want to exchange ideas, we are open to intellectual discussions:

📫 **Contact:** [francoledesma12@gmail.com] (Research & Collaboration)

---
*The Nexus is silent, but its heartbeat is constant.*
`;

function App() {
  const [glitch, setGlitch] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setGlitch(true);
      setTimeout(() => setGlitch(false), 200);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="app">
      <div className="matrix-bg"></div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="portfolio-container"
      >
        <header className="terminal-header">
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <span className="status-dot"></span>
            <Terminal size={18} style={{ marginRight: 10, color: '#00ffaa' }} />
            <span style={{ fontSize: 13, letterSpacing: 2 }}>TERMINAL: FRANCO_LEDESMA_12</span>
          </div>
          <div style={{ display: 'flex', gap: 15 }}>
            <Shield size={16} opacity={0.5} />
            <Zap size={16} opacity={0.5} />
          </div>
        </header>

        <main className="markdown-body">
          <ReactMarkdown>{README_CONTENT}</ReactMarkdown>
        </main>

        <footer style={{ marginTop: 40, textAlign: 'center', opacity: 0.3, fontSize: 10, letterSpacing: 4 }}>
          ANDROMEDA NEXUS | POWERED BY LUZ_IA | 2026
        </footer>
      </motion.div>

      <div className="interactive-sidebar">
        <button className="nav-btn" onClick={() => window.open('https://github.com/francoledesma12-bit', '_blank')}>
          <Github size={16} /> GITHUB
        </button>
        <button className="nav-btn" onClick={() => window.open('https://www.linkedin.com/in/francoledesma12/', '_blank')}>
          <Globe size={16} /> LINKEDIN
        </button>
      </div>

      {glitch && <div style={{
        position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
        background: 'rgba(0, 255, 170, 0.02)', pointerEvents: 'none', zIndex: 100
      }}></div>}
    </div>
  )
}

export default App
