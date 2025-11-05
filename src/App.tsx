import { useMemo, useState } from "react";
import { Plus, Minus, RotateCcw, Shuffle, ChevronRight } from "lucide-react";
import { clamp, randInt } from "./utils/helpers";
import { Cell } from "./types";
import { Button } from "./components/Button";
import { Input } from "./components/Input";
import { Label } from "./components/Label";
import { StackView } from "./components/StackView";
import { QueueView } from "./components/QueueView";
import { ComplexityCard } from "./components/ComplexityCard";

export default function App() {
  const [capacity, setCapacity] = useState<number>(8);
  const [stack, setStack] = useState<number[]>([]);
  const [queue, setQueue] = useState<(number | null)[]>(Array(capacity).fill(null));
  const [head, setHead] = useState<number>(0);
  const [tail, setTail] = useState<number>(0);
  const [length, setLength] = useState<number>(0);
  const [valueInput, setValueInput] = useState<string>("");
  const [log, setLog] = useState<string[]>([]);

  const resetAll = () => {
    setStack([]);
    setQueue(Array(capacity).fill(null));
    setHead(0);
    setTail(0);
    setLength(0);
    setLog([]);
  };

  const applyCapacity = (nextCapRaw: string) => {
    const nextCap = clamp(parseInt(nextCapRaw || "8", 10), 2, 32);
    setCapacity(nextCap);
  };

  const push = (v?: number) => {
    const x = typeof v === "number" ? v : parseInt(valueInput, 10);
    if (Number.isNaN(x)) return;
    if (stack.length >= capacity) {
      setLog((l) => ["Stack overflow (capacity reached)", ...l]);
      return;
    }
    setStack((s) => [...s, x]);
    setLog((l) => [`push(${x})`, ...l]);
    setValueInput("");
  };

  const pop = () => {
    if (stack.length === 0) {
      setLog((l) => ["pop() -> underflow (empty stack)", ...l]);
      return null;
    }
    const s = [...stack];
    const out = s.pop()!;
    setStack(s);
    setLog((l) => [`pop() -> ${out}`, ...l]);
    return out;
  };

  const peek = () => {
    if (stack.length === 0) {
      setLog((l) => ["peek() -> null (empty)", ...l]);
      return null;
    }
    const out = stack[stack.length - 1];
    setLog((l) => [`peek() -> ${out}`, ...l]);
    return out;
  };

  const enqueue = (v?: number) => {
    const x = typeof v === "number" ? v : parseInt(valueInput, 10);
    if (Number.isNaN(x)) return;
    if (length === capacity) {
      setLog((l) => ["enqueue() -> overflow (queue full)", ...l]);
      return;
    }
    const q = [...queue];
    q[tail] = x;
    setQueue(q);
    const newTail = (tail + 1) % capacity;
    setTail(newTail);
    setLength(length + 1);
    setLog((l) => [`enqueue(${x}) @ ${tail}`, ...l]);
    setValueInput("");
  };

  const dequeue = () => {
    if (length === 0) {
      setLog((l) => ["dequeue() -> underflow (empty queue)", ...l]);
      return null;
    }
    const q = [...queue];
    const out = q[head];
    q[head] = null;
    setQueue(q);
    const newHead = (head + 1) % capacity;
    setHead(newHead);
    setLength(length - 1);
    setLog((l) => [`dequeue() -> ${out} @ ${head}`, ...l]);
    return out;
  };

  const front = () => {
    if (length === 0) {
      setLog((l) => ["front() -> null (empty)", ...l]);
      return null;
    }
    const out = queue[head];
    setLog((l) => [`front() -> ${out} @ ${head}`, ...l]);
    return out;
  };

  const randomFill = () => {
    const sCount = Math.min(1 + Math.floor(capacity / 3), capacity);
    const qCount = Math.min(1 + Math.floor(capacity / 3), capacity);
    const sVals = Array.from({ length: sCount }, () => randInt());
    const qVals = Array.from({ length: qCount }, () => randInt());
    
    setStack(sVals);
    
    const q = Array(capacity).fill(null) as (number | null)[];
    let h = 0;
    let t = 0;
    for (const v of qVals) {
      q[t] = v;
      t = (t + 1) % capacity;
    }
    setQueue(q);
    setHead(h);
    setTail(qVals.length % capacity);
    setLength(qVals.length);
    
    setLog((l) => [
      `randomize() -> stack=[${sVals.join(", ")}] queue=[${qVals.join(", ")}]`,
      ...l,
    ]);
    setValueInput("");
  };

  const stackCells: Cell[] = useMemo(() => {
    return Array.from({ length: capacity }, (_, i) => ({
      id: `s-${i}`,
      value: i < stack.length ? stack[i] : null,
    }));
  }, [capacity, stack]);

  const queueCells: Cell[] = useMemo(() => {
    return Array.from({ length: capacity }, (_, i) => ({ 
      id: `q-${i}`, 
      value: queue[i] 
    }));
  }, [capacity, queue]);

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-white to-gray-50 text-gray-900 p-6">
      <div className="max-w-6xl mx-auto grid gap-6">
        <header className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold tracking-tight">Stack & Queue Simulator</h1>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={randomFill}>
              <Shuffle className="inline-block w-4 h-4 mr-1" />
              Randomize
            </Button>
            <Button variant="outline" onClick={resetAll}>
              <RotateCcw className="inline-block w-4 h-4 mr-1" />
              Reset
            </Button>
          </div>
        </header>

        <section className="grid md:grid-cols-3 gap-4">
          <div className="p-4 rounded-2xl bg-white shadow-sm border border-black/10">
            <Label>Value</Label>
            <div className="flex items-center gap-2">
              <Input 
                value={valueInput} 
                onChange={setValueInput} 
                placeholder="e.g., 42" 
                type="number" 
                className="w-full"
              />
              <Button variant="outline" onClick={() => setValueInput(String(randInt()))}>
                Rand
              </Button>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white shadow-sm border border-black/10">
            <Label>Capacity (2–32)</Label>
            <div className="flex items-center gap-2">
              <Input 
                value={capacity} 
                onChange={(v: string) => applyCapacity(v)} 
                type="number" 
                className="w-32"
              />
              <Button onClick={() => setCapacity((c) => clamp(c + 1, 2, 32))}>
                <Plus className="w-4 h-4" />
              </Button>
              <Button onClick={() => setCapacity((c) => clamp(c - 1, 2, 32))}>
                <Minus className="w-4 h-4" />
              </Button>
              <Button variant="outline" onClick={resetAll}>
                Apply & Reset
              </Button>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white shadow-sm border border-black/10">
            <Label>Quick Tips</Label>
            <ul className="text-xs list-disc ml-4 space-y-1 text-black/70">
              <li>Stack: <b>LIFO</b> — push / pop / peek</li>
              <li>Queue: <b>FIFO</b> — enqueue / dequeue / front</li>
              <li>Queue uses a circular buffer; watch <code>head</code> & <code>tail</code></li>
            </ul>
          </div>
        </section>

        <section className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-white shadow-sm border border-black/10">
            <div className="flex items-center gap-2 mb-3">
              <h2 className="text-lg font-semibold">Stack</h2>
            </div>
            <div className="flex flex-wrap gap-2 mb-4">
              <Button onClick={() => push()}>Push</Button>
              <Button variant="outline" onClick={pop}>Pop</Button>
              <Button variant="outline" onClick={peek}>Peek</Button>
            </div>
            <StackView cells={stackCells} topIndex={stack.length - 1} />
          </div>

          <div className="p-4 rounded-2xl bg-white shadow-sm border border-black/10">
            <div className="flex items-center gap-2 mb-3">
              <h2 className="text-lg font-semibold">Queue</h2>
            </div>
            <div className="flex flex-wrap gap-2 mb-4">
              <Button onClick={() => enqueue()}>Enqueue</Button>
              <Button variant="outline" onClick={dequeue}>Dequeue</Button>
              <Button variant="outline" onClick={front}>Front</Button>
            </div>
            <QueueView cells={queueCells} head={head} tail={tail} length={length} />
          </div>
        </section>

        <section className="p-4 rounded-2xl bg-white shadow-sm border border-black/10">
          <div className="flex items-center gap-2 mb-3">
            <h2 className="text-lg font-semibold">Operation Log</h2>
            <ChevronRight className="w-4 h-4 text-black/40" />
            <span className="text-xs text-black/50">Most recent first</span>
          </div>
          {log.length === 0 ? (
            <div className="text-sm text-black/50">
              No operations yet. Try pushing/enqueuing a few numbers.
            </div>
          ) : (
            <ul className="text-sm space-y-1 max-h-48 overflow-auto pr-2">
              {log.map((item, i) => (
                <li key={i} className="font-mono text-xs bg-black/[0.03] rounded-md px-2 py-1">
                  {item}
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="p-4 rounded-2xl bg-white shadow-sm border border-black/10">
          <h3 className="text-base font-semibold mb-2">Time & Space Complexity</h3>
          <div className="grid md:grid-cols-3 gap-3 text-sm">
            <ComplexityCard 
              title="Stack" 
              items={[
                { k: "push", v: "O(1)" },
                { k: "pop", v: "O(1)" },
                { k: "peek", v: "O(1)" },
                { k: "space", v: "O(n)" },
              ]}
            />
            <ComplexityCard 
              title="Queue (circular)" 
              items={[
                { k: "enqueue", v: "O(1)" },
                { k: "dequeue", v: "O(1)" },
                { k: "front", v: "O(1)" },
                { k: "space", v: "O(n)" },
              ]}
            />
            <div className="rounded-xl border border-black/10 bg-gradient-to-br from-white to-gray-50 p-3">
              <div className="text-xs text-black/60 mb-2">Pointers</div>
              <div className="text-xs flex flex-col gap-1">
                <div><b>Stack</b>: <code>top = size - 1</code></div>
                <div><b>Queue</b>: <code>head</code> points to next dequeue; <code>tail</code> to next enqueue</div>
                <div>Wrap-around: <code>(i + 1) % capacity</code></div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
