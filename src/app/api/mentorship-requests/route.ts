import { NextResponse } from "next/server";
import type { MentorshipRequestPayload } from "@/types/mentor";

interface StoredMentorshipRequest extends MentorshipRequestPayload {
  requestId: string;
  submittedAt: string;
  reviewStatus: "pending_admin_review";
}

// In-memory staging store ready to be replaced by a persistent database
// (e.g. PostgreSQL / Supabase / Prisma) when backend integration is added.
const mentorshipRequestQueue: StoredMentorshipRequest[] = [];

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<MentorshipRequestPayload>;

    const fullName = body.fullName?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const organization = body.organization?.trim() ?? "";
    const currentStatus = body.currentStatus?.trim() ?? "";
    const careerInterests = Array.isArray(body.careerInterests)
      ? body.careerInterests.filter((v): v is string => typeof v === "string")
      : [];
    const guidanceNeeded = body.guidanceNeeded?.trim() ?? "";
    const preferredFormat = body.preferredFormat?.trim() ?? "";
    const linkedinUrl = body.linkedinUrl?.trim() ?? "";

    if (
      !fullName ||
      !email ||
      !email.includes("@") ||
      !organization ||
      !currentStatus ||
      careerInterests.length === 0 ||
      !guidanceNeeded ||
      !preferredFormat ||
      !linkedinUrl
    ) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Please complete all required fields, including at least one career interest and a valid email.",
        },
        { status: 400 }
      );
    }

    const requestId = `FR-MNT-${Date.now().toString(36).toUpperCase()}`;
    const record: StoredMentorshipRequest = {
      requestId,
      fullName,
      email,
      organization,
      currentStatus,
      careerInterests,
      guidanceNeeded,
      preferredFormat,
      linkedinUrl,
      mentorSlug: body.mentorSlug,
      mentorName: body.mentorName,
      submittedAt: new Date().toISOString(),
      reviewStatus: "pending_admin_review",
    };

    mentorshipRequestQueue.push(record);

    return NextResponse.json(
      {
        ok: true,
        requestId: record.requestId,
        submittedAt: record.submittedAt,
        reviewStatus: record.reviewStatus,
        message:
          "Your mentorship request has been received for administrative review.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
