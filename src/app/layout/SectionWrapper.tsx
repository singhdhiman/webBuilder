import { type ReactNode } from "react";
import { usePageBuilder } from "../../builder/context/PageBuilderContext";

interface Props {
  id: string;
  children: ReactNode;
}

export default function SectionWrapper({ id, children }: Props) {
  const {
    selectedSectionId,
    selectSection,
    deleteSection,
    duplicateSection,
    moveSection,
    mode,
  } = usePageBuilder();

  const isSelected = selectedSectionId === id;

  return (
    <div
      onClick={(e) => {
        e.stopPropagation();
        if (mode === "edit") selectSection(id);
      }}
      style={{
        position: "relative",
        marginBottom: 16,
        outline: isSelected ? "2px solid #3b82f6" : "1px dashed #ddd",
        cursor: mode === "edit" ? "pointer" : "default",
        background: "#fff",
      }}
    >
      {mode === "edit" && isSelected && (
        <div
          style={{
            position: "absolute",
            top: -14,
            right: 8,
            background: "#111827",
            color: "#fff",
            borderRadius: 6,
            display: "flex",
            overflow: "hidden",
            fontSize: 12,
            zIndex: 10,
          }}
        >
          <Action onClick={() => moveSection(id, "up")}>↑</Action>
          <Action onClick={() => moveSection(id, "down")}>↓</Action>
          <Action onClick={() => duplicateSection(id)}>⧉</Action>
          <Action onClick={() => deleteSection(id)}>🗑</Action>
        </div>
      )}

      {children}
    </div>
  );
}

function Action({
  children,
  onClick,
}: {
  children: ReactNode;
  onClick: () => void;
}) {
  return (
    <div
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      style={{
        padding: "6px 10px",
        cursor: "pointer",
        borderRight: "1px solid #374151",
        userSelect: "none",
      }}
    >
      {children}
    </div>
  );
}
