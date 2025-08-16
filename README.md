# My Portfolio

A modern, responsive portfolio website built with React, TypeScript, and Tailwind CSS.

## 🌐 Live Demo

**Visit my portfolio:** [https://tarunnandgouli.netlify.app/](https://tarunnandgouli.netlify.app/)

## 📱 Repository

**GitHub:** [https://github.com/Tarun-create8/My-Portfolio](https://github.com/Tarun-create8/My-Portfolio)

## 🚀 Features

- Modern React with TypeScript
- Responsive design with Tailwind CSS
- Dark/Light theme toggle
- Smooth animations and transitions
- Contact form
- Project showcase
- Skills and education sections

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Deployment**: Netlify

## 📦 Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd My-Portfolio-main
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) to view it in the browser.

## 🚀 Deployment Status

[![Netlify Status](https://api.netlify.com/api/v1/badges/your-site-id/deploy-status)](https://app.netlify.com/sites/tarunnandgouli/deploys)

## 🚀 Deployment on Netlify

**✅ Successfully deployed to:** [https://tarunnandgouli.netlify.app/](https://tarunnandgouli.netlify.app/)

### Option 1: Deploy via Netlify UI (Recommended)

1. **Push your code to GitHub/GitLab/Bitbucket**

2. **Connect to Netlify**:
   - Go to [netlify.com](https://netlify.com)
   - Sign up/Login with your Git provider
   - Click "New site from Git"
   - Choose your repository

3. **Configure build settings**:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
   - **Node version**: 18 (or higher)

4. **Deploy**: Click "Deploy site"

### Option 2: Deploy via Netlify CLI

1. **Install Netlify CLI**:
```bash
npm install -g netlify-cli
```

2. **Login to Netlify**:
```bash
netlify login
```

3. **Build your project**:
```bash
npm run build
```

4. **Deploy**:
```bash
netlify deploy --prod --dir=dist
```

### Option 3: Drag & Drop

1. **Build your project**:
```bash
npm run build
```

2. **Drag the `dist` folder** to [app.netlify.com/drop](https://app.netlify.com/drop)

## ✅ Deployment Complete

This portfolio has been successfully deployed to Netlify with the following features:
- **Automatic builds** on every Git push
- **Custom domain**: tarunnandgouli.netlify.app
- **HTTPS enabled** for security
- **Global CDN** for fast loading worldwide
- **SPA routing** configured for smooth navigation

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── Contact.tsx     # Contact form
│   ├── Coursework.tsx  # Coursework section
│   ├── Education.tsx   # Education section
│   ├── Header.tsx      # Navigation header
│   ├── Hero.tsx        # Hero section
│   ├── Projects.tsx    # Projects showcase
│   ├── Skills.tsx      # Skills section
│   └── ThemeToggle.tsx # Theme toggle
├── contexts/           # React contexts
│   └── ThemeContext.tsx
├── App.tsx            # Main app component
├── main.tsx           # App entry point
└── index.css          # Global styles
```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🌐 Environment Variables

No environment variables are required for basic deployment. If you add API keys or other sensitive data later, create a `.env` file:

```env
VITE_API_KEY=your_api_key_here
```

## 📝 Customization

1. **Update personal information**: Edit the components in `src/components/`
2. **Modify styling**: Update Tailwind classes or modify `src/index.css`
3. **Add new sections**: Create new components and add them to `App.tsx`
4. **Change theme**: Modify `src/contexts/ThemeContext.tsx`

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 📞 Contact

For any questions or suggestions, feel free to reach out!
