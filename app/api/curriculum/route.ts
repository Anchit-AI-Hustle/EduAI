import { NextRequest, NextResponse } from "next/server";
import embedded from "../../../content-embedded.json";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const boardId = searchParams.get("boardId");
  const yearId = searchParams.get("yearId");

  const { masterIndex, curricula } = embedded as {
    masterIndex: any;
    curricula: Record<string, any>;
  };

  if (boardId && yearId) {
    const doc = curricula[`${boardId}:${yearId}`];
    if (!doc) {
      return NextResponse.json(
        { error: `No curriculum file found for ${boardId} / ${yearId}` },
        { status: 404 }
      );
    }
    return NextResponse.json(doc);
  }

  return NextResponse.json(masterIndex);
}
