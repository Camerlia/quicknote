# QuickNote - Minimal Notes Web App

A clean, modern note-taking application built with React that helps you capture and organize your thoughts quickly.

## Features

- **Create & Edit Notes**: Simple, distraction-free note creation with titles and content
- **Smart Search**: Filter notes by title, content, or tags in real-time
- **Tag Organization**: Add multiple tags to categorize your notes (Work, Ideas, Personal, etc.)
- **Dark Mode**: Easy on the eyes with a beautiful dark theme
- **Sorting Options**: View notes by newest or oldest first
- **Delete Protection**: Two-click confirmation prevents accidental deletions
- **Persistent Storage**: All notes automatically save to localStorage
- **Fully Responsive**: Works seamlessly on desktop, tablet, and mobile devices

## Running the Project Locally

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Camerlia/quicknote.git
   cd quicknote
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` (or the URL shown in your terminal)

### Building for Production

```bash
npm run build
```


## Design & Technical Decisions

### Architecture Choices

**Component Structure**
- Followed a modular component approach with clear separation of concerns
- Created reusable components (`NoteCard`, `NoteModal`, `TagInput`) that can be easily tested and maintained
- Kept the main `QuickNote` component as the state container and coordinator

**State Management**
- Used React Hooks (useState, useEffect, useMemo) instead of Redux for simplicity
- The app's scale doesn't justify the complexity of Redux - local state works perfectly
- `useMemo` for performance optimization on filtering and sorting operations

**Data Persistence**
- Chose localStorage over other options because:
  - No backend setup required
  - Instant read/write operations
  - Perfect for a client-side only application
  - Data persists across sessions without server costs

**Styling Approach**
- Tailwind CSS for rapid development and consistent design system
- Used utility-first approach for maintainability
- Implemented smooth transitions and hover effects for better UX
- Custom color schemes for both light and dark modes

### UX Decisions

**Tag System**
- Implemented keyboard-driven tag input (Enter to add, Backspace to remove)
- Tags are displayed as pills with visual hierarchy
- Can filter notes by tag using a dropdown

**Search Implementation**
- Real-time search across titles, content, and tags
- Debouncing not implemented since filtering is fast even with many notes
- Shows result count to give user feedback

**Delete Confirmation**
- Two-click delete system: first click highlights button, second confirms
- 3-second timeout resets confirmation to prevent accidents
- No modal popup to keep the flow smooth

**Dark Mode**
- Persistent theme selection saved to localStorage
- Clean toggle button with sun/moon icons
- Carefully chosen colors for readability in both modes

## Trade-offs & Known Limitations

### Trade-offs

1. **No Backend**
   - **Pro**: Zero setup, no server costs, instant deployment
   - **Con**: Notes are device-specific, can't sync across devices
   - **Decision**: Acceptable for a minimal notes app focused on quick capture

2. **localStorage Limits**
   - **Pro**: Simple, fast, and synchronous API
   - **Con**: ~5-10MB storage limit (varies by browser)
   - **Decision**: Sufficient for text notes; most users won't hit this limit

3. **No Rich Text Editor**
   - **Pro**: Lightweight, fast, and distraction-free
   - **Con**: Can't format text or add images
   - **Decision**: Keeps the app "minimal" as intended

4. **Client-Side Only Search**
   - **Pro**: Instant results, no network latency
   - **Con**: Can't use advanced search features like fuzzy matching easily
   - **Decision**: Simple includes() search is fast enough for typical use

### Known Limitations

- **No Export/Import**: Users can't easily backup or transfer notes to another device
  - *Future Enhancement*: Add JSON export/import functionality

- **No Note Versions**: Can't undo changes once saved
  - *Future Enhancement*: Implement version history with timestamps

- **Browser-Specific**: Notes don't sync between browsers on the same device
  - *Mitigation*: This is inherent to localStorage design

- **No Markdown Support**: Plain text only
  - *Future Enhancement*: Could add markdown preview toggle

- **Limited Accessibility**: While functional, could improve keyboard navigation
  - *Future Enhancement*: Add better focus management and ARIA labels

- **No Collaboration**: Single-user experience only
  - *Note*: Would require backend for multi-user features

## Tech Stack

- **Framework**: React 18 with Hooks
- **Build Tool**: Vite (fast, modern, and efficient)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Storage**: Browser localStorage API
- **Language**: JavaScript (ES6+)

## Responsive Design

The app adapts seamlessly to different screen sizes:
- **Mobile**: Single column layout, collapsible search
- **Tablet**: Two column grid
- **Desktop**: Three column grid with full features


**Note**: This is a portfolio project showcasing frontend development skills. The focus is on code quality, UX design, and technical decision-making rather than feature completeness.