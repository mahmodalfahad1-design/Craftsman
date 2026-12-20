export type NotifyKind = "info" | "success" | "error";

export interface NotifyItem {
  id: number;
  kind: NotifyKind;
  title: string;
  description?: string;
}

type Listener = () => void;

const DURATION_MS = 4000;
const MAX_VISIBLE = 3;

let items: NotifyItem[] = [];
let nextId = 1;
const listeners = new Set<Listener>();

function emit() {
  listeners.forEach((listener) => listener());
}

export function dismiss(id: number) {
  items = items.filter((item) => item.id !== id);
  emit();
}

function push(kind: NotifyKind, title: string, description?: string) {
  const id = nextId++;
  items = [...items, { id, kind, title, description }].slice(-MAX_VISIBLE);
  emit();
  if (typeof window !== "undefined") {
    window.setTimeout(() => dismiss(id), DURATION_MS);
  }
  return id;
}

export function notify(title: string, options?: { description?: string }) {
  return push("info", title, options?.description);
}
notify.success = (title: string, options?: { description?: string }) =>
  push("success", title, options?.description);
notify.error = (title: string, options?: { description?: string }) =>
  push("error", title, options?.description);

export function subscribe(listener: Listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getSnapshot() {
  return items;
}

const EMPTY: NotifyItem[] = [];
export function getServerSnapshot() {
  return EMPTY;
}
