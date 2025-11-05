# Stack & Queue Simulator

A visual, interactive web application for learning and demonstrating Stack (LIFO) and Queue (FIFO) data structures with real-time animations and operation logging.

## Features

- **Stack Operations**: Push, Pop, Peek with visual LIFO behavior
- **Queue Operations**: Enqueue, Dequeue, Front with circular buffer implementation
- **Visual Indicators**: Animated cells with top/head/tail pointer badges
- **Operation Logging**: Chronological log of all operations
- **Adjustable Capacity**: Configure data structure size (2-32 elements)
- **Random Fill**: Quickly populate structures with random values
- **Complexity Reference**: Built-in time/space complexity cheatsheet
- **Smooth Animations**: Framer Motion powered transitions

## Technology Stack

- React 18 + TypeScript
- Vite (build tool)
- Tailwind CSS (styling)
- Framer Motion (animations)
- lucide-react (icons)

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser to the URL shown (typically `http://localhost:5173`)

## Usage

### Stack Operations

- **Push**: Enter a value and click "Push" to add to the top of the stack
- **Pop**: Remove and display the top element
- **Peek**: View the top element without removing it

### Queue Operations

- **Enqueue**: Enter a value and click "Enqueue" to add to the queue
- **Dequeue**: Remove and display the front element
- **Front**: View the front element without removing it

### Controls

- **Value Input**: Enter numbers manually or click "Rand" for random values
- **Capacity**: Adjust the maximum size (2-32), then click "Apply & Reset"
- **Randomize**: Fill both structures with random values
- **Reset**: Clear all data and logs

## Project Structure

```
├── src/
│   ├── App.tsx                 # Main application component
│   ├── components/
│   │   ├── Button.tsx          # Reusable button component
│   │   ├── Input.tsx           # Reusable input component
│   │   ├── Label.tsx           # Reusable label component
│   │   ├── StackView.tsx       # Stack visualization
│   │   ├── QueueView.tsx       # Queue visualization
│   │   └── ComplexityCard.tsx  # Complexity display
│   ├── utils/
│   │   └── helpers.ts          # Utility functions
│   ├── types/
│   │   └── index.ts            # TypeScript interfaces
│   ├── main.tsx                # Entry point
│   └── index.css               # Tailwind imports
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
└── tailwind.config.js
```

## Build for Production

```bash
npm run build
```

The optimized build will be in the `dist/` directory.

## Preview Production Build

```bash
npm run preview
```

## Implementation Details

### Stack
- Simple array-based implementation
- Top pointer tracks the last element
- O(1) time complexity for all operations

### Queue
- Circular buffer implementation
- Head pointer for dequeue operations
- Tail pointer for enqueue operations
- Wrap-around using modulo arithmetic: `(index + 1) % capacity`
- O(1) time complexity for all operations

## License

MIT
