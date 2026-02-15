import { NextResponse } from "next/server";
import { auth } from "@/app/api/auth/[...nextauth]/route";
import connectDB from "@/lib/mongodb";
import Story from "@/models/Story";

// Force Node.js runtime (required for MongoDB)
export const runtime = "nodejs";

// GET: Fetch user's stories
export async function GET() {
    try {
        const session = await auth();

        if (!session?.user?.id) {
            return NextResponse.json(
                { error: "Unauthorized" },
                { status: 401 }
            );
        }

        await connectDB();

        const stories = await Story.find({ userId: session.user.id })
            .sort({ createdAt: -1 })
            .lean();

        return NextResponse.json({ stories });
    } catch (error: any) {
        console.error("[Stories API] Error fetching stories:", error);
        return NextResponse.json(
            { error: "Failed to fetch stories", details: error.message },
            { status: 500 }
        );
    }
}

// DELETE: Remove a story
export async function DELETE(req: Request) {
    try {
        const session = await auth();

        if (!session?.user?.id) {
            return NextResponse.json(
                { error: "Unauthorized" },
                { status: 401 }
            );
        }

        const { searchParams } = new URL(req.url);
        const storyId = searchParams.get("id");

        if (!storyId) {
            return NextResponse.json(
                { error: "Story ID is required" },
                { status: 400 }
            );
        }

        await connectDB();

        // Ensure user owns the story before deleting
        const story = await Story.findOne({
            _id: storyId,
            userId: session.user.id,
        });

        if (!story) {
            return NextResponse.json(
                { error: "Story not found or unauthorized" },
                { status: 404 }
            );
        }

        await Story.deleteOne({ _id: storyId });

        return NextResponse.json({ message: "Story deleted successfully" });
    } catch (error: any) {
        console.error("[Stories API] Error deleting story:", error);
        return NextResponse.json(
            { error: "Failed to delete story", details: error.message },
            { status: 500 }
        );
    }
}
