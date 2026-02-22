# Yashraj Panda - Premium AI Engineer Portfolio

Welcome to your new ultra-premium, dark-tech aesthetic portfolio! This project is built using Next.js 16 (App Router), Tailwind CSS v4, and Framer Motion.

## 📦 Setup Instructions

1. **Install dependencies**:
   ```bash
   npm install
   ```
2. **Run local development server**:
   ```bash
   npm run dev
   ```
3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📄 Resume File Placement
1. Ensure your resume is named `resume.pdf`.
2. Place this file inside the `public` folder at the root of the project (`public/resume.pdf`).
3. The "Download Resume" button on the Hero section is already configured to point to `/resume.pdf`.

## 📸 Profile Image
Your picture (`profile.jpg`) has been placed inside the `public` folder and is automatically linked in the About section.

## ✉️ EmailJS Configuration (Contact Form)
The current contact form simulates a successful message send. To make it functional using EmailJS:
1. Create a free account at [EmailJS](https://www.emailjs.com/).
2. Add a new Email Service (e.g., Gmail) and copy your `Service ID`.
3. Create an Email Template with variables `{{name}}`, `{{email}}`, and `{{message}}`. Copy your `Template ID`.
4. Go to Account > API Keys and copy your `Public Key`.
5. Run `npm install @emailjs/browser`.
6. Update `src/components/sections/Contact.tsx` inside the `handleSubmit` function:
   ```javascript
   import emailjs from '@emailjs/browser';
   // inside handleSubmit:
   emailjs.send(
     'YOUR_SERVICE_ID', 
     'YOUR_TEMPLATE_ID', 
     { name: formData.name, email: formData.email, message: formData.message }, 
     'YOUR_PUBLIC_KEY'
   ).then(() => setSubmitStatus("success"));
   ```

## 🚀 Vercel Deployment Steps
1. Push this entire repository to your GitHub account.
2. Go to [Vercel.com](https://vercel.com/) and log in with your GitHub account.
3. Click "Add New..." -> "Project".
4. Import your repository from GitHub.
5. Vercel will automatically detect Next.js. Leave the build settings as default and click **Deploy**.
6. Once deployed, you can map your custom domain in the Vercel project settings.

## 🔮 Suggestions for Future Upgrades
- **MDX Blog**: Add a `/blog` route using `next-mdx-remote` to write articles about AI research.
- **Dark/Light Mode**: Add `next-themes` and configure Tailwind's light mode equivalents (Currently locked to strict Dark Mode per your requirements).
- **3D Spline Integration**: Replace the particles in the hero section with an interactive 3D model using `@splinetool/react-spline`.
- **Backend API**: Connect the contact form to a Supabase backend to keep a permanent database of your leads/inquiries.
