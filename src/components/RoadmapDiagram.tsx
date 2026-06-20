"use client";

import { useCallback, useMemo, useState, useEffect } from "react";
import ReactFlow, {
  Node,
  Edge,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  MarkerType,
  NodeProps,
  Position,
} from "reactflow";
import "reactflow/dist/style.css";
import type { Chapter, ChapterStatus, SubtopicProgress, SubtopicDetail } from "@/lib/types";
import NodeSidePanel from "./NodeSidePanel";
import ProgressBar from "./ProgressBar";

interface Props {
  subject: string;
  grade: number;
  chapter: Chapter;
  onChapterProgressChange?: (chapterId: string, status: ChapterStatus) => void;
}

// ReactFlow Custom Node representing Subtopics (topics, checkpoints, info cards)
function SubtopicNode({ data }: NodeProps) {
  const statusClass = data.status ? `status-${data.status}` : "status-not-started";
  const typeClass = `type-${data.type || "topic"}`;
  
  return (
    <div className={`react-flow__node-subtopic ${typeClass} ${statusClass}`}>
      {data.label}
    </div>
  );
}

const nodeTypes = { subtopic: SubtopicNode };

export default function RoadmapDiagram({ subject, grade, chapter, onChapterProgressChange }: Props) {
  const [selectedSubtopic, setSelectedSubtopic] = useState<SubtopicDetail | null>(null);
  const [subtopicProgress, setSubtopicProgress] = useState<SubtopicProgress>({});

  const storageKey = `studypath-subtopics-progress-${subject}-${grade}-${chapter.id}`;

  // Load progress from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        setSubtopicProgress(JSON.parse(saved));
      } else {
        setSubtopicProgress({});
      }
    } catch {}
  }, [storageKey, chapter.id]);

  const updateSubtopicProgress = (subtopicId: string, status: ChapterStatus) => {
    const next = { ...subtopicProgress, [subtopicId]: status };
    setSubtopicProgress(next);
    localStorage.setItem(storageKey, JSON.stringify(next));

    // Calculate if the entire chapter's status should change
    // If all subtopics are "done", chapter is "done"
    // If some are "learning" or "done", chapter is "learning"
    // If all are "not-started", chapter is "not-started"
    if (chapter.subtopicDetails && chapter.subtopicDetails.length > 0) {
      const total = chapter.subtopicDetails.length;
      const doneCount = chapter.subtopicDetails.filter((s) => next[s.id] === "done").length;
      const learningCount = chapter.subtopicDetails.filter((s) => next[s.id] === "learning").length;

      let chapterStatus: ChapterStatus = "not-started";
      if (doneCount === total) {
        chapterStatus = "done";
      } else if (doneCount > 0 || learningCount > 0) {
        chapterStatus = "learning";
      }

      if (onChapterProgressChange) {
        onChapterProgressChange(chapter.id, chapterStatus);
      }
    }
  };

  const subtopics = useMemo(() => chapter.subtopicDetails || [], [chapter]);

  const doneCount = useMemo(
    () => subtopics.filter((s) => subtopicProgress[s.id] === "done").length,
    [subtopics, subtopicProgress]
  );

  // Generate node positions in a beautiful, branching layout resembling roadmap.sh
  const nodes: Node[] = useMemo(() => {
    return subtopics.map((sub, i) => {
      // Determine columns based on type
      let x = 300; // default center column
      const y = i * 140 + 60; // vertical sequence

      if (sub.type === "checkpoint") {
        x = 520; // Checkpoints branch to the right column
      } else if (sub.type === "info") {
        x = 80;  // Info refreshers/tips branch to the left column
      } else {
        // Normal topics stay centered, or alternate slightly for organic feel
        x = i % 2 === 0 ? 280 : 320;
      }

      return {
        id: sub.id,
        type: "subtopic",
        position: { x, y },
        data: {
          label: sub.title,
          type: sub.type,
          status: subtopicProgress[sub.id] || "not-started",
        },
        sourcePosition: Position.Bottom,
        targetPosition: Position.Top,
      };
    });
  }, [subtopics, subtopicProgress]);

  // Generate edges based on subtopics' prerequisites
  const edges: Edge[] = useMemo(() => {
    const list: Edge[] = [];
    
    subtopics.forEach((sub) => {
      // Direct connection
      if (sub.prerequisites && sub.prerequisites.length > 0) {
        sub.prerequisites.forEach((preqId) => {
          list.push({
            id: `${preqId}-${sub.id}`,
            source: preqId,
            target: sub.id,
            animated: subtopicProgress[preqId] === "done" && subtopicProgress[sub.id] !== "done",
            style: { 
              stroke: subtopicProgress[preqId] === "done" ? "#22c55e" : "#94a3b8", 
              strokeWidth: 3 
            },
            markerEnd: { 
              type: MarkerType.ArrowClosed, 
              color: subtopicProgress[preqId] === "done" ? "#22c55e" : "#94a3b8" 
            },
          });
        });
      } else {
        // If it's not the first node and doesn't have a prerequisite, connect to previous node automatically
        const idx = subtopics.indexOf(sub);
        if (idx > 0) {
          const prev = subtopics[idx - 1];
          list.push({
            id: `${prev.id}-${sub.id}`,
            source: prev.id,
            target: sub.id,
            animated: subtopicProgress[prev.id] === "done" && subtopicProgress[sub.id] !== "done",
            style: { 
              stroke: subtopicProgress[prev.id] === "done" ? "#22c55e" : "#94a3b8", 
              strokeWidth: 2 
            },
            markerEnd: { 
              type: MarkerType.ArrowClosed, 
              color: subtopicProgress[prev.id] === "done" ? "#22c55e" : "#94a3b8" 
            },
          });
        }
      }
    });

    return list;
  }, [subtopics, subtopicProgress]);

  const [flowNodes, setFlowNodes, onNodesChange] = useNodesState(nodes);
  const [flowEdges, setFlowEdges, onEdgesChange] = useEdgesState(edges);

  useEffect(() => {
    setFlowNodes(nodes);
    setFlowEdges(edges);
  }, [nodes, edges, setFlowNodes, setFlowEdges]);

  const onNodeClick = useCallback(
    (_: React.MouseEvent, node: Node) => {
      const sub = subtopics.find((s) => s.id === node.id);
      if (sub) {
        setSelectedSubtopic(sub);
      }
    },
    [subtopics]
  );

  const currentStatus = selectedSubtopic
    ? subtopicProgress[selectedSubtopic.id] || "not-started"
    : "not-started";

  return (
    <div className="space-y-5">
      {/* Mini stats above roadmap */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-xs text-slate-500 font-semibold bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200">
            <span className="w-2.5 h-2.5 rounded bg-yellow-400 border border-slate-900 inline-block" />
            Key Topics
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-500 font-semibold bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200">
            <span className="w-2.5 h-2.5 rounded bg-slate-800 inline-block" />
            Checkpoints & Practice
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-500 font-semibold bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200">
            <span className="w-2.5 h-2.5 rounded bg-white border border-slate-400 border-dashed inline-block" />
            Reference Info
          </div>
        </div>
        <div className="text-sm font-bold text-slate-600 bg-white border border-slate-100 px-4 py-1.5 rounded-xl shadow-sm">
          Chapter Mastered: <span className="text-accent-600 font-extrabold">{doneCount}/{subtopics.length}</span> Topics
        </div>
      </div>

      <ProgressBar done={doneCount} total={subtopics.length} />

      <div className="bg-slate-50 rounded-2xl border border-slate-200/80 overflow-hidden relative" style={{ height: 600 }}>
        <ReactFlow
          nodes={flowNodes}
          edges={flowEdges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onNodeClick={onNodeClick}
          nodeTypes={nodeTypes}
          fitView
          fitViewOptions={{ padding: 0.2 }}
          attributionPosition="bottom-left"
          nodesDraggable={false}
          nodesConnectable={false}
          elementsSelectable={false}
        >
          <Controls showInteractive={false} className="shadow-lg border border-slate-100 rounded-xl" />
          <Background color="#cbd5e1" gap={18} size={1} />
        </ReactFlow>
      </div>

      {selectedSubtopic && (
        <NodeSidePanel
          subtopic={selectedSubtopic}
          status={currentStatus}
          onStatusChange={(s) => {
            updateSubtopicProgress(selectedSubtopic.id, s);
            setSelectedSubtopic(null);
          }}
          onClose={() => setSelectedSubtopic(null)}
        />
      )}
    </div>
  );
}
