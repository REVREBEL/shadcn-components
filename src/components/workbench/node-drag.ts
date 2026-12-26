export const NODE_DRAG = "application/x-stencil-node";

export function isNodeDrag(data: DataTransfer) {
  return [...data.types].includes(NODE_DRAG);
}

export function draggedNodeId(data: DataTransfer) {
  return data.getData(NODE_DRAG);
}

export function beginNodeDrag(event: { dataTransfer: DataTransfer | null; stopPropagation: () => void }, id: string) {
  if (!event.dataTransfer) return;
  event.stopPropagation();
  event.dataTransfer.setData(NODE_DRAG, id);
  event.dataTransfer.effectAllowed = "move";
}
