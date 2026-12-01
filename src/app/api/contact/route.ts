
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

function escapeHtml(value: string) {
    return value.replace(/[&<>"']/g, (char) => {
        const entities: Record<string, string> = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;",
        };

        return entities[char];
    });
}

export async function POST(req: Request) {
    try {
        const { name, email, subject, message } =
            await req.json();

        if (!name || !email || !subject || !message) {
            return NextResponse.json(
                { success: false, message: "All fields are required." },
                { status: 400 }
            );
        }

        if (
            typeof name !== "string" ||
            typeof email !== "string" ||
            typeof subject !== "string" ||
            typeof message !== "string" ||
            name.length > 100 ||
            email.length > 254 ||
            subject.length > 200 ||
            message.length > 5000
        ) {
            return NextResponse.json(
                { success: false, message: "Invalid form data." },
                { status: 400 }
            );
        }

        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            },
        });


        await transporter.sendMail({
            from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
            to: process.env.EMAIL_USER,
            replyTo: email,
            subject: `New Portfolio Message: ${subject}`,

            text: `
            Name: ${name}
            Email: ${email}
            Subject: ${subject}
            Message: ${message}
                `,

            html: `
            <!DOCTYPE html>
            <html>
            <head>
                <meta charset="UTF-8" />
                <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            </head>

            <body style="margin:0; padding:0; background-color:#f1f5f9; font-family:Arial, Helvetica, sans-serif;">

                <div style="max-width:600px; margin:30px auto; padding:20px;">

                    <div style="background:#ffffff; border-radius:16px; overflow:hidden; border:1px solid #e2e8f0;">

                        <!-- Header -->
                        <div style="background:#0f172a; padding:30px 25px; text-align:center;">
                            <h1 style="color:#ffffff; margin:0; font-size:24px;">
                                New Contact Message
                            </h1>
                            <p style="color:#cbd5e1; font-size:14px; margin:10px 0 0;">
                                You have received a new message from your portfolio.
                            </p>
                        </div>

                        <!-- Content -->
                        <div style="padding:30px 25px;">

                            <h2 style="color:#0f172a; font-size:19px; margin:0 0 20px;">
                                Contact Details
                            </h2>

                            <div style="margin-bottom:18px;">
                                <p style="color:#64748b; font-size:12px; margin:0 0 5px;">
                                    FULL NAME
                                </p>
                                <p style="color:#0f172a; font-size:15px; font-weight:bold; margin:0;">
                                    ${escapeHtml(name)}
                                </p>
                            </div>

                            <div style="margin-bottom:18px;">
                                <p style="color:#64748b; font-size:12px; margin:0 0 5px;">
                                    EMAIL ADDRESS
                                </p>
                                <p style="font-size:15px; margin:0;">
                                    <a href="mailto:${escapeHtml(email)}"
                                    style="color:#2563eb; text-decoration:none;">
                                        ${escapeHtml(email)}
                                    </a>
                                </p>
                            </div>

                            <div style="margin-bottom:25px;">
                                <p style="color:#64748b; font-size:12px; margin:0 0 5px;">
                                    SUBJECT
                                </p>
                                <p style="color:#0f172a; font-size:15px; font-weight:bold; margin:0;">
                                    ${escapeHtml(subject || "No subject")}
                                </p>
                            </div>

                            <!-- Message -->
                            <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:12px; padding:20px;">

                                <h3 style="color:#0f172a; font-size:16px; margin:0 0 12px;">
                                    Message
                                </h3>

                                <p style="color:#475569; font-size:14px; line-height:1.8; margin:0; white-space:pre-wrap; overflow-wrap:anywhere;">${escapeHtml(message)}</p>

                            </div>

                            <!-- Reply Button -->
                            <div style="text-align:center; margin-top:28px;">
                                <a href="mailto:${escapeHtml(email)}"
                                style="display:inline-block; background:#2563eb; color:#ffffff; text-decoration:none; padding:13px 28px; border-radius:8px; font-size:14px; font-weight:bold;">
                                    Reply to Message
                                </a>
                            </div>

                        </div>

                        <!-- Footer -->
                        <div style="background:#f8fafc; border-top:1px solid #e2e8f0; padding:20px; text-align:center;">
                            <p style="color:#64748b; font-size:12px; margin:0;">
                                This email was sent from your Portfolio Contact Form.
                            </p>
                            <p style="color:#94a3b8; font-size:11px; margin:8px 0 0;">
                                © ${new Date().getFullYear()} Portfolio. All rights reserved.
                            </p>
                        </div>

                    </div>
                </div>

            </body>
            </html>
            `,
        });


        return NextResponse.json({
            success: true,
            message: "Message sent successfully!",
        });

    } catch (error) {
        console.error("Contact API Error:", error);

        return NextResponse.json(
            { success: false, message: "Failed to send message." },
            { status: 500 }
        );
    }
}
