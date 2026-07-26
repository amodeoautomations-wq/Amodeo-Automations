import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      fullName,
      businessName,
      email,
      phone,
      services,
      details,
    } = body as {
      fullName?: string;
      businessName?: string;
      email?: string;
      phone?: string;
      services?: string[];
      details?: string;
    };

    if (!fullName || !fullName.trim()) {
      return NextResponse.json({ error: "Full name is required." }, { status: 400 });
    }

    if (!email || !email.trim()) {
      return NextResponse.json({ error: "Email address is required." }, { status: 400 });
    }

    if (!services || !services.length) {
      return NextResponse.json({ error: "Select at least one service." }, { status: 400 });
    }

    if (!details || !details.trim()) {
      return NextResponse.json({ error: "Project details are required." }, { status: 400 });
    }

    const html = `
      <h2>New Project Inquiry</h2>
      <p><strong>Full Name:</strong> ${fullName}</p>
      <p><strong>Business Name:</strong> ${businessName || "N/A"}</p>
      <p><strong>Email Address:</strong> ${email}</p>
      <p><strong>Phone Number:</strong> ${phone || "N/A"}</p>
      <p><strong>Selected Services:</strong> ${services.join(", ")}</p>
      <p><strong>Project Details:</strong></p>
      <p>${details.replace(/\n/g, "<br />")}</p>
    `;

    const data = await resend.emails.send({
      from: "Amodeo Automations <onboarding@resend.dev>",
      to: ["amodeoautomations@gmail.com"],
      subject: `New project inquiry from ${fullName}`,
      html,
    });

    return NextResponse.json({ success: true, id: data.data?.id }, { status: 200 });
  } catch (error) {
    console.error("Contact form submission failed", error);
    return NextResponse.json(
      { error: "Unable to send message right now. Please try again shortly." },
      { status: 500 },
    );
  }
}
