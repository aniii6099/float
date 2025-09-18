# Frontend Chat Application

A modern React-based chat application built with TypeScript, Vite, and Tailwind CSS. This project features a landing page and a chat interface with theme switching capabilities.

## 🚀 Quick Start

### Prerequisites

Before running this project, make sure you have the following installed:

- **Node.js** (version 16.0 or higher)
- **npm** (comes with Node.js) or **yarn**

You can check if you have Node.js installed by running:
```bash
node --version
npm --version
```

### Installation

1. **Navigate to the project directory**
   ```bash
   # Navigate to the project folder (this is important!)
   cd project
   ```
   
   **Note:** Make sure you're in the `project` directory, not the root folder. The `package.json` file should be in your current directory.

2. **Install dependencies (REQUIRED FIRST STEP)**
   ```bash
   npm install
   ```
   
   ⚠️ **Important:** You MUST run `npm install` before trying to start the development server. This installs all the required packages including Vite.
   
   Or if you prefer yarn:
   ```bash
   yarn install
   ```

### Running the Development Server

1. **Start the development server**
   ```bash
   npm run dev
   ```
   
   Or with yarn:
   ```bash
   yarn dev
   ```

2. **Open your browser**
   - The application will be available at `http://localhost:5173`
   - The development server will automatically open your default browser
   - The page will reload automatically when you make changes to the source code

### Available Scripts

- `npm run dev` - Starts the development server
- `npm run build` - Builds the project for production
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run ESLint to check for code quality issues

## 🏗️ Project Structure

```
src/
├── components/          # React components
│   ├── ChatBox.tsx     # Chat input component
│   ├── ChatInterface.tsx # Main chat interface
│   ├── LandingPage.tsx  # Landing page component
│   ├── MessageArea.tsx  # Message display area
│   ├── Sidebar.tsx     # Sidebar navigation
│   └── ThemeToggle.tsx # Theme switching component
├── data/               # Static data
│   └── oceanFacts.ts   # Ocean facts data
├── hooks/              # Custom React hooks
│   └── useTheme.tsx    # Theme management hook
├── App.tsx             # Main application component
├── main.tsx           # Application entry point
└── index.css          # Global styles
```

## 🛠️ Technologies Used

- **React 18** - Frontend framework
- **TypeScript** - Type safety
- **Vite** - Build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Icon library
- **Supabase** - Backend services (if configured)

## 🎨 Features

- **Landing Page** - Welcome screen with call-to-action
- **Chat Interface** - Interactive chat functionality
- **Theme Toggle** - Switch between light and dark themes
- **Responsive Design** - Works on desktop and mobile devices
- **Modern UI** - Clean and intuitive user interface

## 🔧 Configuration

### Environment Variables

If you need to configure Supabase or other services, create a `.env` file in the project root:

```bash
# .env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Tailwind CSS

The project uses Tailwind CSS for styling. Configuration can be found in `tailwind.config.js`.

## 📦 Building for Production

To create a production build:

```bash
npm run build
```

The built files will be in the `dist` directory. You can preview the production build locally with:

```bash
npm run preview
```

## 🐛 Troubleshooting

### Common Issues

1. **Port already in use**
   - If port 5173 is already in use, Vite will automatically use the next available port
   - Check the terminal output for the actual URL

2. **Node modules issues**
   - Delete `node_modules` folder and `package-lock.json`
   - Run `npm install` again

3. **TypeScript errors**
   - Make sure you're using a compatible TypeScript version
   - Check `tsconfig.json` for configuration

### Getting Help

- Check the terminal output for error messages
- Ensure all dependencies are properly installed
- Verify Node.js version compatibility

## 📝 Development Notes

- The project uses ESLint for code quality
- Hot module replacement is enabled for fast development
- TypeScript strict mode is enabled
- The project follows React best practices

## 🚀 Deployment

This project can be deployed to any static hosting service such as:
- Vercel
- Netlify
- GitHub Pages
- AWS S3 + CloudFront

Simply run `npm run build` and upload the contents of the `dist` directory to your hosting service.

---

**Happy coding! 🎉**
