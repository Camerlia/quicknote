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
- **Fully Responsive**: Works seamlessly on desktop, tablet, and mobile devices.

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
- **Desktop**: Three column grid with full features.