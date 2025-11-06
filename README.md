# Login-Gated Todo App with JSON Server

A complete React-based todo application with authentication, CRUD operations, pagination, search with debouncing, and optimistic UI updates.

## 🚀 Features

- **Authentication**: Dummy login system with session persistence
- **CRUD Operations**: Create, Read, Update (toggle), and Delete todos
- **Pagination**: Server-side pagination with navigation controls
- **Search**: Debounced search with AbortController for request cancellation
- **Character Limit**: 120 character limit with live counter
- **Optimistic Updates**: Immediate UI updates with rollback on failure
- **Responsive Design**: Mobile-friendly interface
- **Loading States**: Clear loading and error feedback

## 🛠 Tech Stack

- **Frontend**: React 19 + Vite
- **HTTP Client**: Axios with interceptors
- **Backend**: JSON Server (mock API)
- **Styling**: Pure CSS (no frameworks)

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## 🔧 Installation & Setup

1. **Clone and install dependencies:**
   ```bash
   git clone https://github.com/Sybarite2808/ass-9.git
   cd ass-9
   npm install
   ```

2. **Start JSON Server (Terminal 1):**
   ```bash
   npx json-server --watch db.json --port 3001
   ```

3. **Start React App (Terminal 2):**
   ```bash
   npm run dev
   ```

4. **Access the application:**
   - React App: http://localhost:5173
   - JSON Server: http://localhost:3001

## 🔐 Test Credentials

Use these credentials to log in:

- **Username**: `bicky` | **Password**: `secret`
- **Username**: `student` | **Password**: `1234`

## 📁 Project Structure

```
src/
├── api/
│   ├── http.js          # Axios instance with interceptors
│   ├── authApi.js       # Authentication API functions
│   └── todosApi.js      # Todo CRUD API functions
├── components/
│   ├── LoginForm.jsx    # Login component with validation
│   ├── TodoForm.jsx     # Create todo with char counter
│   ├── TodoItem.jsx     # Individual todo item with actions
│   └── TodoList.jsx     # Main todo list with pagination/search
├── App.jsx              # Main app component with routing logic
└── App.css              # All styles (no inline styling)
```

## 🎯 Key Implementation Details

### Authentication Flow
- Session stored in `localStorage` as JSON
- Automatic session restoration on app reload
- Secure logout clears session data

### Debounced Search with AbortController
```javascript
// 500ms debounce with request cancellation
useEffect(() => {
  const timeout = setTimeout(() => {
    if (abortController.current) {
      abortController.current.abort();
    }
    abortController.current = new AbortController();
    fetchTodos(page, search, abortController.current.signal);
  }, 500);
  
  return () => clearTimeout(timeout);
}, [search, page]);
```

### Optimistic Updates
- **Toggle Todo**: UI updates immediately, rollback on API failure
- **Delete Todo**: Item removed from list immediately, restored on failure
- **Create Todo**: New item prepended to list after API success

### Pagination Strategy
- Server-side pagination using `_page` and `_limit` parameters
- Client tracks current page and total count
- Search resets to page 1 automatically

### Character Limit Implementation
- Live character counter (120 max)
- Visual feedback when limit exceeded
- Form submission disabled when over limit

## 🔌 API Endpoints

### Authentication
- `GET /users?username={username}&password={password}` - Login lookup

### Todos
- `GET /todos?userId={id}&_page={page}&_limit={limit}&q={search}` - Fetch todos
- `POST /todos` - Create todo
- `PATCH /todos/{id}` - Update todo (toggle completion)
- `DELETE /todos/{id}` - Delete todo

## 🎨 Styling Approach

All styles are centralized in `src/App.css` with no inline styling:

- **Responsive Design**: Mobile-first approach
- **Component-based Classes**: Organized by component/functionality  
- **State-based Styling**: `.completed`, `.loading`, `.error` states
- **Accessibility**: Focus states and proper contrast ratios

## 🧪 Testing the App

1. **Login**: Use provided credentials
2. **Create Todos**: Test character limit and validation
3. **Search**: Try different search terms with real-time results
4. **Pagination**: Navigate between pages
5. **Toggle/Delete**: Test optimistic updates and error scenarios
6. **Logout**: Verify session clearing

## 🚨 Error Handling

- **Network Errors**: Graceful fallback with user-friendly messages
- **Validation Errors**: Form-level validation with clear feedback
- **API Failures**: Optimistic updates with automatic rollback
- **Session Expiry**: Automatic redirect to login screen

## 🔄 State Management

- **Component State**: React hooks for local state
- **Session Persistence**: localStorage for user sessions
- **Optimistic Updates**: Immediate UI changes with error recovery
- **Request Cancellation**: AbortController prevents race conditions

## 📱 Browser Support

- Modern browsers with ES6+ support
- Responsive design for mobile and desktop
- Accessible keyboard navigation

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

---

**Note**: This is a demonstration app using JSON Server as a mock backend. In production, implement proper authentication, validation, and security measures.

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
