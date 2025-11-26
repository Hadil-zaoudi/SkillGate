# Next.js Project Template

This is a template for a Next.js project featuring common features like authentication, reusable components, and API integration. It follows a modular structure, enabling easier collaboration and scalability for frontend development.

## Folder Structure

The project is organized into the following directories:

```plaintext
src/
├── assets/                     # Static assets (images, icons, fonts)
│   ├── images/                 # Static images
│   │   ├── logo.png
│   │   ├── banner.jpg
│   ├── icons/                  # SVG or icon files
│   │   ├── search.svg
│   │   ├── user.svg
│   ├── fonts/                  # Custom fonts
│       ├── OpenSans-Regular.ttf
│       ├── Roboto-Bold.ttf
│
├── components/                 # Reusable UI components
│   ├── Button.jsx
│   ├── Navbar.jsx
│   ├── Card.jsx
│
├── pages/                      # Page-level components (Next.js routing)
│   ├── _app.jsx                # Custom App component
│   ├── index.jsx               # Homepage ("/")
│   ├── about.jsx               # About page ("/about")
│   ├── dashboard/              # Nested route ("/dashboard")
│   │   ├── index.jsx           # Dashboard main page
│   │   ├── settings.jsx        # Dashboard settings ("/dashboard/settings")
│
├── features/                   # Feature-specific components and logic
│   ├── authentication/         
│   │   ├── LoginForm.jsx
│   │   ├── RegisterForm.jsx
│   │   ├── authSlice.js        # State management for authentication (optional)
│   ├── userProfile/
│       ├── UserProfile.jsx
│       ├── EditProfileForm.jsx
│
├── hooks/                      # Custom React hooks
│   ├── useAuth.js              # Hook to manage authentication state
│   ├── useFetchData.js         # Hook for fetching data
│
├── services/                   # API calls and configuration
│   ├── api.js                  # Axios instance with base URL
│   ├── authService.js          # Login, register, logout functions
│   ├── userService.js          # API calls related to user data
│
├── styles/                     # Global and shared styles
│   ├── globals.css             # General styles
│   ├── variables.css           # CSS variables for colors, fonts, etc.
│
├── utils/                      # Utility functions
│   ├── formatDate.js           # Format dates
│   ├── calculateAge.js         # Utility to calculate age
│   ├── constants.js            # App-wide constants (e.g., API URLs)
│
├── tests/                      # Unit and integration tests
│   ├── Button.test.jsx
│   ├── api.test.js
│
├── middleware.js               # Middleware for authentication (optional)

```
### Key Features

- **Modular Components**: The project is structured around reusable components like `Button.jsx`, `Navbar.jsx`, and `Card.jsx` to keep the UI consistent and maintainable.
- **Dynamic Routing**: The `pages/` directory uses Next.js' built-in file-based routing. You can create nested routes, for example:
  - `/dashboard` maps to `pages/dashboard/index.jsx`.
  - `/dashboard/settings` maps to `pages/dashboard/settings.jsx`.
- **API Integration**: Use API routes within `pages/api/` for handling server-side logic such as authentication and user management.
- **State Management**: You can manage authentication state in `features/authentication/` and use custom hooks like `useAuth.js` to handle login and registration.
- **Middleware**: Optional middleware in `middleware.js` for tasks such as authentication checks before accessing certain pages.
- **Testing**: The project is set up with unit and integration tests under the `tests/` folder for ensuring code quality.
