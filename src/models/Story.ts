import mongoose, { Schema, model, models } from "mongoose";

export interface IQuiz {
    question: string;
    options: string[];
    correctAnswer: string; // Changed from number to string
}

export interface IStory {
    _id: string;
    userId: mongoose.Types.ObjectId;
    title: string;
    topic: string;
    level: string;
    tone: string;
    story: string;
    quiz: IQuiz[];
    audioUrl: string | null;
    audioGeneratedAt: Date | null;
    createdAt: Date;
    updatedAt: Date;
}

const QuizSchema = new Schema<IQuiz>({
    question: {
        type: String,
        required: true,
    },
    options: {
        type: [String],
        required: true,
    },
    correctAnswer: {
        type: String, // Changed from Number to String
        required: true,
    },
});

const StorySchema = new Schema<IStory>(
    {
        userId: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true, // Index for fast user story queries
        },
        title: {
            type: String,
            required: true,
            trim: true,
        },
        topic: {
            type: String,
            required: true,
        },
        level: {
            type: String,
            required: true,
            enum: ["Beginner", "Intermediate", "Advanced"],
        },
        tone: {
            type: String,
            required: true,
            enum: ["Storytelling", "Fun", "Conversational", "Serious"],
        },
        story: {
            type: String,
            required: true,
        },
        quiz: {
            type: [QuizSchema],
            required: true,
        },
        audioUrl: {
            type: String,
            default: null,
        },
        audioGeneratedAt: {
            type: Date,
            default: null,
        },
    },
    {
        timestamps: true,
    }
);

// Prevent model recompilation during hot reload
const Story = models.Story || model<IStory>("Story", StorySchema);

export default Story;
