import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Story from "@/models/Story";

const ELEVENLABS_API_KEY = process.env.ELEVENLABS_API_KEY;
const MAX_CHUNK_SIZE = 2500; // ElevenLabs recommended limit

// ============================================
// 1️⃣ DYNAMIC VOICE MAPPING
// ============================================
// Replace these with your preferred voice IDs from ElevenLabs
const VOICE_MAP = {
    storytelling: "21m00Tcm4TlvDq8ikWAM", // Rachel - warm, narrative
    fun: "pNInz6obpgDQGcFmaJgB", // Adam - energetic, playful
    conversational: "EXAVITQu4vr4xnSDxMaL", // Bella - natural, friendly
    serious: "VR6AewLTigWG4xSOukaG", // Arnold - clear, authoritative
} as const;

type ToneType = keyof typeof VOICE_MAP;

// ============================================
// 2️⃣ TONE-BASED VOICE SETTINGS
// ============================================
const VOICE_SETTINGS = {
    storytelling: {
        stability: 0.4,
        style: 0.9,
        similarity_boost: 0.8,
    },
    fun: {
        stability: 0.3,
        style: 1.0,
        similarity_boost: 0.7,
    },
    conversational: {
        stability: 0.6,
        style: 0.5,
        similarity_boost: 0.9,
    },
    serious: {
        stability: 0.75,
        style: 0.2,
        similarity_boost: 0.9,
    },
} as const;

// ============================================
// 3️⃣ EMOTIONAL TEXT PREPROCESSING
// ============================================
const TONE_INSTRUCTIONS = {
    storytelling: "[Speak warmly and dramatically, like narrating a magical story.]",
    fun: "[Sound energetic and playful, like telling an exciting adventure.]",
    conversational: "[Speak naturally and casually, like explaining to a friend.]",
    serious: "[Speak clearly and calmly, like a professor explaining an important topic.]",
} as const;

/**
 * Wrap text with emotional performance instructions
 */
function addEmotionalContext(text: string, tone: ToneType): string {
    const instruction = TONE_INSTRUCTIONS[tone];
    return `${instruction}\n\n${text}`;
}

/**
 * Enhance text with natural pauses by preserving paragraph spacing
 */
function enhanceTextForSpeech(text: string): string {
    // Replace double newlines with longer pauses
    return text
        .replace(/\n\n+/g, "... ") // Paragraph breaks become pauses
        .replace(/\n/g, ". "); // Single newlines become sentence breaks
}

// ============================================
// 4️⃣ MAIN API ROUTE
// ============================================
export async function POST(req: Request) {
    try {
        const { text, tone = "storytelling" } = await req.json();

        console.log("[TTS] Request received");
        console.log("[TTS] Tone:", tone);
        console.log("[TTS] API Key present:", !!ELEVENLABS_API_KEY);

        // Validate API key
        if (!ELEVENLABS_API_KEY) {
            console.error("[TTS] ERROR: ElevenLabs API key not configured");
            return NextResponse.json(
                {
                    error: "ElevenLabs API key not configured. Please add ELEVENLABS_API_KEY to .env.local and restart the server."
                },
                { status: 500 }
            );
        }

        // Validate input
        if (!text || typeof text !== "string") {
            return NextResponse.json(
                { error: "Text is required" },
                { status: 400 }
            );
        }

        // Validate tone
        const validTone = (tone.toLowerCase() in VOICE_MAP)
            ? tone.toLowerCase() as ToneType
            : "storytelling";

        // Get voice configuration for this tone
        const voiceId = VOICE_MAP[validTone];
        const voiceSettings = VOICE_SETTINGS[validTone];

        console.log("[TTS] Using voice:", voiceId);
        console.log("[TTS] Voice settings:", voiceSettings);

        // Enhance text with natural pauses
        const enhancedText = enhanceTextForSpeech(text);

        // Note: Emotional context instructions are only useful for ElevenLabs AI voices
        // They get read aloud if using other TTS systems, so we skip them for now
        // const emotionalText = addEmotionalContext(enhancedText, validTone);

        // Split text into chunks if needed
        const chunks = splitTextIntoChunks(enhancedText, MAX_CHUNK_SIZE);
        console.log(`[TTS] Processing ${chunks.length} chunk(s)`);

        // Generate audio for each chunk
        const audioBuffers: ArrayBuffer[] = [];

        for (let i = 0; i < chunks.length; i++) {
            console.log(`[TTS] Generating audio for chunk ${i + 1}/${chunks.length}`);

            const audioBuffer = await generateAudioChunk(
                chunks[i],
                voiceId,
                voiceSettings
            );
            audioBuffers.push(audioBuffer);
        }

        // Merge all audio buffers
        const mergedAudio = mergeAudioBuffers(audioBuffers);

        console.log("[TTS] Successfully generated audio");

        // Return the merged audio
        return new NextResponse(mergedAudio, {
            headers: {
                "Content-Type": "audio/mpeg",
                "Content-Length": mergedAudio.byteLength.toString(),
            },
        });
    } catch (error: any) {
        console.error("[TTS] Error:", error.message);
        return NextResponse.json(
            { error: "Failed to generate audio", details: error.message },
            { status: 500 }
        );
    }
}

// ============================================
// HELPER FUNCTIONS
// ============================================

/**
 * Split text into chunks at sentence boundaries
 */
function splitTextIntoChunks(text: string, maxLength: number): string[] {
    if (text.length <= maxLength) {
        return [text];
    }

    const chunks: string[] = [];
    const sentences = text.match(/[^.!?]+[.!?]+/g) || [text];
    let currentChunk = "";

    for (const sentence of sentences) {
        if ((currentChunk + sentence).length > maxLength) {
            if (currentChunk) {
                chunks.push(currentChunk.trim());
            }
            currentChunk = sentence;
        } else {
            currentChunk += sentence;
        }
    }

    if (currentChunk) {
        chunks.push(currentChunk.trim());
    }

    return chunks;
}

/**
 * Generate audio for a single text chunk using ElevenLabs API
 */
async function generateAudioChunk(
    text: string,
    voiceId: string,
    voiceSettings: typeof VOICE_SETTINGS[ToneType]
): Promise<ArrayBuffer> {
    console.log(`[TTS] Calling ElevenLabs API for ${text.length} characters`);

    const response = await fetch(
        `https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`,
        {
            method: "POST",
            headers: {
                "xi-api-key": ELEVENLABS_API_KEY!,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                text,
                model_id: "eleven_multilingual_v2",
                voice_settings: voiceSettings,
            }),
        }
    );

    console.log(`[TTS] ElevenLabs API response status: ${response.status}`);

    if (!response.ok) {
        const errorText = await response.text();
        console.error(`[TTS] ElevenLabs API error response:`, errorText);
        throw new Error(`ElevenLabs API error: ${response.status} - ${errorText}`);
    }

    console.log(`[TTS] Successfully received audio chunk`);
    return await response.arrayBuffer();
}

/**
 * Merge multiple audio buffers into a single buffer
 */
function mergeAudioBuffers(buffers: ArrayBuffer[]): ArrayBuffer {
    if (buffers.length === 1) {
        return buffers[0];
    }

    // Calculate total length
    const totalLength = buffers.reduce((sum, buffer) => sum + buffer.byteLength, 0);

    // Create a new buffer to hold all audio
    const merged = new Uint8Array(totalLength);
    let offset = 0;

    for (const buffer of buffers) {
        merged.set(new Uint8Array(buffer), offset);
        offset += buffer.byteLength;
    }

    return merged.buffer;
}
