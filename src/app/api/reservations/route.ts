import { NextResponse } from "next/server";

interface ReservationPayload {
  inquiryType?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  date?: string;
  time?: string;
  guests?: string;
  space?: string;
  message?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ReservationPayload;

    const firstName = body.firstName?.trim() ?? "";
    const lastName = body.lastName?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const phone = body.phone?.trim() ?? "";
    const date = body.date?.trim() ?? "";
    const guests = body.guests?.trim() ?? "";

    const errors: Record<string, string> = {};

    if (firstName.length < 2) errors.firstName = "Please enter your first name.";
    if (lastName.length < 2) errors.lastName = "Please enter your last name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = "Please enter a valid email address.";
    }
    if (phone.length < 7) {
      errors.phone = "Please enter a valid phone number.";
    }
    if (!date) {
      errors.date = "Please choose your preferred date.";
    }
    if (!guests || Number.isNaN(Number(guests)) || Number(guests) < 1) {
      errors.guests = "Please specify the number of guests.";
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        { ok: false, message: "Please review the highlighted fields.", errors },
        { status: 400 }
      );
    }

    const reference = `TGI-${Date.now().toString(36).toUpperCase().slice(-6)}`;

    return NextResponse.json({
      ok: true,
      reference,
      receivedAt: new Date().toISOString(),
      summary: {
        inquiryType: body.inquiryType || "table",
        name: `${firstName} ${lastName}`,
        email,
        phone,
        date,
        time: body.time || "Flexible",
        guests,
        space: body.space || "Any Available Space",
        message: body.message?.trim() || "",
      },
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid request payload. Please try again." },
      { status: 400 }
    );
  }
}
