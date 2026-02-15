# EduStory: Story-Driven Learning

EduStory is an educational platform designed to transform complex topics into immersive narrative experiences. The project focuses on "Story-Driven Learning," using narrative structures to make educational content more engaging and memorable.

## Core Features

- Narrative Generation: Converts topics into age-appropriate stories using natural language models.
- Audio Integration: Features high-fidelity story narration via ElevenLabs.
- Knowledge Assessment: Generates interactive quizzes based on story content to validate learning.
- Claymorphism UI: A custom, tactile design system built for a premium user experience.
- Authentication: Secure user accounts and data persistence via NextAuth and MongoDB.

## Tech Stack

### Frontend
- **Framework**: [Next.js 15+](https://nextjs.org/) (App Router)
- **Library**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)

### Backend & Database
- **Runtime**: [Node.js](https://nodejs.org/)
- **Database**: [MongoDB Atlas](https://www.mongodb.com/atlas)
- **ORM**: [Mongoose](https://mongoosejs.com/)
- **Auth**: [NextAuth.js](https://next-auth.js.org/)

### AI & APIs
- **LLM**: [Hugging Face Inference API](https://huggingface.co/)
- **Voice**: [ElevenLabs API](https://elevenlabs.io/)

---

## 🚀 Getting Started

### Prerequisites
To run this project locally, you will need:
- Node.js 18 or higher
- A MongoDB Atlas database
- API keys for Hugging Face and ElevenLabs

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/edustory.git
   cd edustory
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure Environment Variables:
   Create a .env.local file in the root directory:
   ```env
   HUGGING_FACE_API_KEY=your_key
   ELEVENLABS_API_KEY=your_key
   MONGODB_URI=your_mongodb_uri
   NEXTAUTH_SECRET=your_secret
   NEXTAUTH_URL=http://localhost:3000
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

## Design Philosophy

The application utilizes a Claymorphism aesthetic. This approach emphasizes tactile elements through the use of soft rounded corners, high-depth shadows, and inner glows. The goal is to create a digital environment that feels responsive and physically grounded.

---

Developed by Raj koli.


