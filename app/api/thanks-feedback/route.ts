import { NextResponse } from "next/server";
import { z } from "zod";
import { assertRepeatApiIpLimit, RepeatRateLimitError } from "@/lib/repeat-rate-limit";

// Sends /thanks feedback to the PostHog survey "Thanks page — anything you wanna say"
// (api type, project 575638) from the server, so ad blockers can't drop it.
const SURVEY_ID = "01a22bd2-7b05-0000-51de-29e14d1ba15d";
const QUESTION_ID = "b38a8472-0272-47b8-90ca-68c9f5085a16";
const QUESTION = "anything you wanna say?";

const bodySchema = z.object({
  response: z.string().trim().min(1).max(2000),
  distinctId: z.string().trim().min(1).max(200).optional(),
});

export async function POST(request: Request) {
  try {
    try {
      await assertRepeatApiIpLimit(request);
    } catch (error) {
      // Only a real limit hit blocks feedback; if the limiter's store is down, still accept it.
      if (error instanceof RepeatRateLimitError) throw error;
    }
    const { response, distinctId } = bodySchema.parse(await request.json());

    const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN?.trim();
    const host = process.env.NEXT_PUBLIC_POSTHOG_HOST?.trim();
    if (!token || !host?.startsWith("https://")) {
      return NextResponse.json({ error: "Feedback is not configured." }, { status: 503 });
    }

    const res = await fetch(`${host.replace(/\/$/, "")}/i/v0/e/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        api_key: token,
        event: "survey sent",
        distinct_id: distinctId || `thanks-anon-${crypto.randomUUID()}`,
        properties: {
          $survey_id: SURVEY_ID,
          $survey_questions: [{ id: QUESTION_ID, question: QUESTION, response }],
          [`$survey_response_${QUESTION_ID}`]: response,
          $survey_completed: true,
          $process_person_profile: false,
          source: "thanks_page",
        },
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      return NextResponse.json({ error: "Couldn't send right now." }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    if (error instanceof RepeatRateLimitError) {
      return NextResponse.json({ error: "Too many messages, try again in a minute." }, { status: 429 });
    }
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Write something first." }, { status: 400 });
    }
    return NextResponse.json({ error: "Couldn't send right now." }, { status: 500 });
  }
}
