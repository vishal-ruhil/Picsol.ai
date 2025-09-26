# Copilot Instructions for AI Coding Agents

## Project Overview
- This is a React + Vite app for image editing and AI-powered features, named `picsol-ai`.
- Main entry points: `App.tsx`, `index.tsx`, and `components/` directory.
- Key service: `services/geminiService.ts` (handles Gemini API integration).
- UI logic and features are modularized in `components/` (e.g., `AddProductModal.tsx`, `CropPanel.tsx`, `ImageUploader.tsx`).

## Developer Workflows
- **Install dependencies:** `npm install`
- **Run locally:** `npm run dev`
- **Build for production:** `npm run build`
- **Preview production build:** `npm run preview`
- **Start static server:** `npm run start` (requires `serve` package)
- **API Key:** Set `GEMINI_API_KEY` in `.env.local` for Gemini API access.

## Project-Specific Patterns
- **Component Structure:** All UI and logic are in `components/`, each file is a self-contained React component.
- **Type Definitions:** Shared types are in `types.ts`.
- **Styling:** Global styles in `index.css`.
- **Image Editing:** Core logic for image manipulation is in `CropPanel.tsx`, `FilterPanel.tsx`, and related components.
- **AI Integration:** Use `services/geminiService.ts` for all Gemini API calls. Do not call Gemini API directly from components.
- **State Management:** State is managed locally in components; no global state library is used.

## External Dependencies
- `@google/genai` for Gemini API
- `react-image-crop` for cropping UI
- `vite` for build tooling

## Conventions
- Use functional React components and hooks.
- Keep business logic in services, not in UI components.
- Add new features as new components in `components/`.
- Use TypeScript for all code.

## References
- See `README.md` for setup and run instructions.
- See `services/geminiService.ts` for AI integration patterns.
- See `components/` for UI and feature examples.
- See `types.ts` for shared types.

---

**Update this file if you introduce new architectural patterns, workflows, or conventions.**
