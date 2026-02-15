export type EducationLevel = "Beginner" | "Intermediate" | "Advanced";
export type Tone = "Fun" | "Serious" | "Storytelling" | "Conversational";

export interface StoryRequest {
    topic: string;
    level: EducationLevel;
    tone: Tone;
}

export interface QuizQuestion {
    question: string;
    options: string[];
    correctAnswer: string;
}

export interface StoryResponse {
    title: string;
    story: string;
    quiz: QuizQuestion[];
    topic: string;
    level: EducationLevel;
    tone: Tone;
    createdAt: string;
    id: string;
    _id?: string; // MongoDB document ID
    audioUrl?: string; // Cached audio URL
}

