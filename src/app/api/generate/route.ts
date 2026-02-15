import { NextResponse } from "next/server";
import axios from "axios";
import fs from "fs";
import path from "path";
import { auth } from "@/app/api/auth/[...nextauth]/route";
import connectDB from "@/lib/mongodb";
import Story from "@/models/Story";

const MODEL = "Qwen/Qwen2.5-7B-Instruct";

const LOG_FILE = path.join(process.cwd(), "api-debug.log");

function fileLog(message: string, data?: any) {
    const timestamp = new Date().toISOString();
    const logEntry = `[${timestamp}] ${message} ${data ? JSON.stringify(data, null, 2) : ""}\n`;
    try {
        fs.appendFileSync(LOG_FILE, logEntry);
    } catch (e) {
        console.error("Failed to write to log file:", e);
    }
}

/**
 * Sanitize JSON string by removing markdown code blocks and fixing common issues
 */
function sanitizeJsonString(rawContent: string): string {
    let cleaned = rawContent.trim();

    // Remove markdown code blocks
    cleaned = cleaned.replace(/```json\s*/g, "").replace(/```\s*/g, "");

    // Remove any leading/trailing whitespace
    cleaned = cleaned.trim();

    // Find the first { and last }
    const firstBrace = cleaned.indexOf("{");
    const lastBrace = cleaned.lastIndexOf("}");

    if (firstBrace !== -1 && lastBrace !== -1) {
        cleaned = cleaned.substring(firstBrace, lastBrace + 1);
    }

    return cleaned;
}

export async function POST(req: Request) {
    let content = "";

    try {
        const { topic, level, tone } = await req.json();

        fileLog("--- EduStory AI: Request Received ---");
        fileLog(`Topic: ${topic}, Level: ${level}, Tone: ${tone}`);

        const apiKey = process.env.HUGGING_FACE_API_KEY;
        fileLog("API Key Auth:", apiKey ? "Present" : "MISSING");

        if (!apiKey) {
            return NextResponse.json(
                { error: "Hugging Face API key not configured" },
                { status: 500 }
            );
        }

        if (!topic || !level || !tone) {
            return NextResponse.json(
                { error: "Missing required fields: topic, level, or tone" },
                { status: 400 }
            );
        }

        const prompt = `You are an expert educational content creator. Generate an engaging story and quiz about "${topic}" for ${level} learners with a ${tone} tone.

Return ONLY a valid JSON object (no markdown, no extra text):
{
  "title": "Story Title",
  "story": "Full story text (300-500 words)",
  "quiz": [
    {
      "question": "Question text?",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctAnswer": "Option A"
    }
  ]
}

Generate exactly 5 quiz questions. Each question must have 4 options. The correctAnswer must match one option exactly.`;

        console.log("[Generate API] 🚀 Calling Hugging Face Serverless Inference...");
        fileLog("Calling Hugging Face Serverless Inference...");

        try {
            const response = await axios.post(
                `https://api-inference.huggingface.co/models/${MODEL}`,
                {
                    inputs: prompt,
                    parameters: {
                        max_new_tokens: 2500,
                        temperature: 0.7,
                        return_full_text: false,
                    },
                },
                {
                    headers: {
                        Authorization: `Bearer ${apiKey}`,
                        "Content-Type": "application/json",
                    },
                    timeout: 60000,
                }
            );

            console.log("[Generate API] ✅ Response received");
            fileLog("Response received. Status:", response.status);

            // Hugging Face returns array with generated_text
            content = response.data[0]?.generated_text || response.data.generated_text || JSON.stringify(response.data);

            // Apply robustness layer
            const jsonStr = sanitizeJsonString(content);
            const parsedData = JSON.parse(jsonStr);

            console.log("[Generate API] ✅ Story parsed successfully");
            fileLog("Success! Generated story and quiz.");

            // Get user session
            console.log("[Generate API] 🔍 Checking user session...");
            const session = await auth();
            console.log("[Generate API] Session result:", session ? `✅ User: ${session.user?.email}, ID: ${session.user?.id}` : "❌ No session found");

            // If user is authenticated, save to database
            if (session?.user?.id) {
                console.log("[Generate API] 💾 User authenticated, saving to database...");
                try {
                    console.log("[Generate API] 🔌 Connecting to MongoDB...");
                    await connectDB();
                    console.log("[Generate API] ✅ MongoDB connected");

                    console.log("[Generate API] 📝 Creating story document...");
                    const storyDoc = await Story.create({
                        userId: session.user.id,
                        title: parsedData.title || topic,
                        topic,
                        level,
                        tone,
                        story: parsedData.story,
                        quiz: parsedData.quiz,
                    });

                    console.log("[Generate API] ✅ Story saved! ID:", storyDoc._id.toString());
                    fileLog("Story saved to database with ID:", storyDoc._id);

                    return NextResponse.json({
                        ...parsedData,
                        topic,
                        level,
                        tone,
                        id: storyDoc._id.toString(),
                        createdAt: storyDoc.createdAt.toISOString(),
                    });
                } catch (dbError: any) {
                    console.error("[Generate API] ❌ Database error:", dbError);
                    fileLog("Database save error:", dbError.message);
                    // Fall back to returning without saving
                }
            } else {
                console.log("[Generate API] ⚠️ No authenticated user, skipping database save");
            }

            // Fallback: return without saving (for unauthenticated users)
            console.log("[Generate API] 📤 Returning story without database save");
            return NextResponse.json({
                ...parsedData,
                topic,
                level,
                tone,
                id: Math.random().toString(36).substring(7),
                createdAt: new Date().toISOString()
            });
        } catch (apiError: any) {
            console.error("[Generate API] ❌ AI Service Error:", apiError.response?.data || apiError.message);
            fileLog("--- AI Service Failure ---");
            fileLog("Error:", apiError.response?.data || apiError.message);

            if (apiError instanceof SyntaxError || apiError.message.includes("JSON")) {
                fileLog("JSON Parsing Error! Raw content length:", content.length);
                fileLog("RAW CONTENT PREVIEW:", content.substring(0, 500) + "...");
            }

            return NextResponse.json(
                {
                    error: "Failed to generate story",
                    details: apiError.response?.data?.error || apiError.message,
                    hint: "The system might be loading your creative theme. Please try again in a moment.",
                },
                { status: 500 }
            );
        }
    } catch (error: any) {
        console.error("[Generate API] ❌ Unexpected error:", error);
        fileLog("--- Unexpected Server Error ---");
        fileLog("Error:", error.message);
        fileLog("Stack:", error.stack);

        return NextResponse.json(
            { error: "Internal server error", details: error.message },
            { status: 500 }
        );
    }
}
