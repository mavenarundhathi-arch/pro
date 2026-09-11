import React, { useState, useEffect, useRef } from 'react';
import { RotateCcw, CheckCircle2, Sparkles, HelpCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

interface Point {
  x: number;
  y: number;
}

interface Node {
  id: number;
  x: number;
  y: number;
}

interface Edge {
  u: number;
  v: number;
}

export const ZenUntangleGame: React.FC<{ onWin: (xp: number) => void }> = ({ onWin }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [nodes, setNodes] = useState<Node[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);
  const [intersectionsCount, setIntersectionsCount] = useState<number>(1);
  const [draggedNodeId, setDraggedNodeId] = useState<number | null>(null);
  const [hasWon, setHasWon] = useState<boolean>(false);
  const [moves, setMoves] = useState<number>(0);

  // Initialize planar graph that is scrambled
  const initGraph = () => {
    // 6-node planar graph
    const initialEdges: Edge[] = [
      { u: 0, v: 1 }, { u: 1, v: 2 }, { u: 2, v: 3 },
      { u: 3, v: 4 }, { u: 4, v: 5 }, { u: 5, v: 0 },
      { u: 0, v: 3 }, { u: 1, v: 4 },
    ];

    // Scramble node positions
    const initialNodes: Node[] = [
      { id: 0, x: 260, y: 80 },
      { id: 1, x: 80, y: 220 },
      { id: 2, x: 320, y: 260 },
      { id: 3, x: 100, y: 90 },
      { id: 4, x: 280, y: 240 },
      { id: 5, x: 180, y: 160 },
    ];

    setNodes(initialNodes);
    setEdges(initialEdges);
    setHasWon(false);
    setMoves(0);
  };

  useEffect(() => {
    initGraph();
  }, []);

  // Geometry helper: do line segments (p1, p2) and (p3, p4) intersect?
  const doIntersect = (p1: Point, p2: Point, p3: Point, p4: Point): boolean => {
    const ccw = (a: Point, b: Point, c: Point) => {
      return (c.y - a.y) * (b.x - a.x) > (b.y - a.y) * (c.x - a.x);
    };
    return (
      ccw(p1, p3, p4) !== ccw(p2, p3, p4) &&
      ccw(p1, p2, p3) !== ccw(p1, p2, p4)
    );
  };

  // Count edge crossings
  const calculateIntersections = (currentNodes: Node[], currentEdges: Edge[]): number => {
    let count = 0;
    for (let i = 0; i < currentEdges.length; i++) {
      for (let j = i + 1; j < currentEdges.length; j++) {
        const e1 = currentEdges[i];
        const e2 = currentEdges[j];

        // Skip edges sharing an endpoint
        if (e1.u === e2.u || e1.u === e2.v || e1.v === e2.u || e1.v === e2.v) {
          continue;
        }

        const n1 = currentNodes.find((n) => n.id === e1.u);
        const n2 = currentNodes.find((n) => n.id === e1.v);
        const n3 = currentNodes.find((n) => n.id === e2.u);
        const n4 = currentNodes.find((n) => n.id === e2.v);

        if (n1 && n2 && n3 && n4) {
          if (doIntersect(n1, n2, n3, n4)) {
            count++;
          }
        }
      }
    }
    return count;
  };

  // Draw graph on canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || nodes.length === 0) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;

    ctx.clearRect(0, 0, w, h);

    const crossCount = calculateIntersections(nodes, edges);
    setIntersectionsCount(crossCount);

    if (crossCount === 0 && !hasWon && moves > 0) {
      setHasWon(true);
      onWin(150);
      try {
        confetti({ particleCount: 60, spread: 70, origin: { y: 0.6 } });
      } catch {}
    }

    // Draw edges
    edges.forEach((edge) => {
      const uNode = nodes.find((n) => n.id === edge.u);
      const vNode = nodes.find((n) => n.id === edge.v);
      if (!uNode || !vNode) return;

      // Check if this edge crosses any other
      let isCrossed = false;
      for (let j = 0; j < edges.length; j++) {
        const other = edges[j];
        if (edge.u === other.u || edge.u === other.v || edge.v === other.u || edge.v === other.v) continue;
        const o1 = nodes.find((n) => n.id === other.u);
        const o2 = nodes.find((n) => n.id === other.v);
        if (o1 && o2 && doIntersect(uNode, vNode, o1, o2)) {
          isCrossed = true;
          break;
        }
      }

      ctx.beginPath();
      ctx.moveTo(uNode.x, uNode.y);
      ctx.lineTo(vNode.x, vNode.y);
      ctx.lineWidth = isCrossed ? 2.5 : 3;
      ctx.strokeStyle = isCrossed ? '#f87171' : '#0284c7';
      ctx.stroke();
    });

    // Draw nodes
    nodes.forEach((node) => {
      const isDragged = node.id === draggedNodeId;

      ctx.beginPath();
      ctx.arc(node.x, node.y, isDragged ? 16 : 14, 0, Math.PI * 2);
      ctx.fillStyle = isDragged ? '#38bdf8' : '#ffffff';
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = crossCount === 0 ? '#10b981' : '#0284c7';
      ctx.stroke();

      // Center dot
      ctx.beginPath();
      ctx.arc(node.x, node.y, 4, 0, Math.PI * 2);
      ctx.fillStyle = '#0284c7';
      ctx.fill();
    });
  }, [nodes, edges, draggedNodeId, hasWon, moves]);

  // Pointer event handlers for dragging
  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas || hasWon) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    for (const node of nodes) {
      const dist = Math.hypot(node.x - x, node.y - y);
      if (dist <= 24) {
        setDraggedNodeId(node.id);
        canvas.setPointerCapture(e.pointerId);
        break;
      }
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (draggedNodeId === null) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = Math.max(20, Math.min(canvas.width - 20, e.clientX - rect.left));
    const y = Math.max(20, Math.min(canvas.height - 20, e.clientY - rect.top));

    setNodes((prev) =>
      prev.map((n) => (n.id === draggedNodeId ? { ...n, x, y } : n))
    );
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (draggedNodeId !== null) {
      setDraggedNodeId(null);
      setMoves((m) => m + 1);
      try {
        canvasRef.current?.releasePointerCapture(e.pointerId);
      } catch {}
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 border border-sky-100 shadow-sm space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-sky-600">Topological Planar Geometry</span>
          <h3 className="text-lg font-bold text-slate-900">Zen Untangle (Planar Graph)</h3>
          <p className="text-xs text-slate-500">Drag the circular nodes until no red lines intersect.</p>
        </div>

        <div className="flex items-center space-x-3">
          <div className={`px-3 py-1 rounded-xl text-xs font-bold border ${
            intersectionsCount === 0
              ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
              : 'bg-rose-50 text-rose-700 border-rose-300'
          }`}>
            {intersectionsCount === 0 ? '✨ Untangled!' : `${intersectionsCount} Crossing Lines`}
          </div>

          <button
            onClick={initGraph}
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
            title="Reset Puzzle"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Canvas Board */}
      <div className="relative rounded-2xl overflow-hidden border border-sky-200 bg-sky-50/40 flex items-center justify-center p-2 aspect-[4/3] max-w-lg mx-auto">
        <canvas
          ref={canvasRef}
          width={400}
          height={320}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          className="w-full h-full cursor-grab active:cursor-grabbing touch-none select-none"
        />

        {hasWon && (
          <div className="absolute inset-0 bg-white/80 backdrop-blur-xs flex flex-col items-center justify-center p-6 text-center animate-in zoom-in-95 duration-200">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-2 shadow-md">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h4 className="text-base font-bold text-slate-900">Cognitive Harmony Restored!</h4>
            <p className="text-xs text-slate-600 max-w-xs mt-1">
              Topological untangling engages your visuospatial parietal lobe, actively suppressing depressive rumination.
            </p>
            <button
              onClick={initGraph}
              className="mt-4 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold transition-colors shadow-md"
            >
              Play Another Layout
            </button>
          </div>
        )}
      </div>

      <div className="bg-sky-50 rounded-xl p-3 border border-sky-200/80 text-[11px] text-sky-900 flex items-center justify-between">
        <span>Moves Made: <strong className="text-sky-700">{moves}</strong></span>
        <span className="text-slate-500 italic">Red = Intersecting • Blue = Clear edge</span>
      </div>
    </div>
  );
};
