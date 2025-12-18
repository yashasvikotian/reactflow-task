# Reasoning & Design Decisions

## Architecture
The app is divided into layout, canvas, UI components, state, and API layers to keep responsibilities clear and maintainable.

## State Management
Zustand is used for UI and selection state to avoid prop drilling while keeping state minimal.

## Data Fetching
Mock APIs with simulated latency are used along with TanStack Query for caching, loading, and error handling.

## ReactFlow Usage
ReactFlow manages the interactive graph including drag, zoom, selection, deletion, and fit-to-view behavior.

## UI
shadcn/ui components provide consistent styling for inputs, tabs, badges, and buttons.

## Bonus
An Add Node feature was implemented to demonstrate dynamic graph updates.
