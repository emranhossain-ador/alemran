import { NextResponse } from "next/server";
import {
    RESUME_FALLBACK_DOWNLOAD_URL,
    RESUME_FILE_ID,
    RESUME_FILE_NAME,
} from "../../../data/resume";

/**
 * Proxies the resume hosted on Google Drive and re-emits it as an attachment.
 *
 * Linking straight to Drive works, but it returns `application/octet-stream`
 * from a different origin and can insert a confirmation page for larger files.
 * Fetching it server-side lets us force:
 *   - `Content-Type: application/pdf`
 *   - `Content-Disposition: attachment; filename="..."`
 * so every browser saves a properly named PDF in one click.
 */

const UPSTREAM_URLS = [
    `https://drive.usercontent.google.com/download?id=${RESUME_FILE_ID}&export=download`,
    `https://drive.google.com/uc?export=download&id=${RESUME_FILE_ID}`,
];

const MAX_FILE_BYTES = 15 * 1024 * 1024; // 15 MB safety cap for a CV.

function attachmentHeaders(byteLength: number): HeadersInit {
    return {
        "Content-Type": "application/pdf",
        "Content-Length": String(byteLength),
        "Content-Disposition": `attachment; filename="${RESUME_FILE_NAME}"; filename*=UTF-8''${encodeURIComponent(RESUME_FILE_NAME)}`,
        "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
        "X-Content-Type-Options": "nosniff",
        "Access-Control-Allow-Origin": "*",
    };
}

async function fetchResume(): Promise<Response | null> {
    for (const url of UPSTREAM_URLS) {
        try {
            const upstream = await fetch(url, {
                headers: {
                    // Some CDNs treat unknown UAs differently; act like a browser.
                    "User-Agent":
                        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36",
                    Accept: "application/pdf,application/octet-stream,*/*",
                },
                cache: "no-store",
                redirect: "follow",
            });

            if (!upstream.ok || !upstream.body) continue;

            const contentType = upstream.headers.get("content-type") ?? "";
            const contentLength = Number(upstream.headers.get("content-length") ?? 0);

            // Drive returns HTML when it wants a virus-scan confirmation — skip it.
            if (contentType.includes("text/html")) continue;
            if (contentLength > MAX_FILE_BYTES) continue;

            return upstream;
        } catch {
            // Try the next mirror.
        }
    }

    return null;
}

export async function GET() {
    const upstream = await fetchResume();

    if (!upstream) {
        // Last resort: hand the browser straight to Google Drive.
        return NextResponse.redirect(RESUME_FALLBACK_DOWNLOAD_URL, {
            status: 307,
            headers: { "Cache-Control": "no-store" },
        });
    }

    const lengthHeader = upstream.headers.get("content-length");
    const byteLength = lengthHeader ? Number(lengthHeader) : 0;

    return new NextResponse(upstream.body, {
        status: 200,
        headers: byteLength
            ? attachmentHeaders(byteLength)
            : { ...attachmentHeaders(0), "Transfer-Encoding": "chunked" },
    });
}

/** A HEAD probe lets the UI confirm the file is reachable before downloading. */
export async function HEAD() {
    const upstream = await fetchResume();

    if (!upstream) {
        return new NextResponse(null, { status: 503, headers: { "Cache-Control": "no-store" } });
    }

    const lengthHeader = upstream.headers.get("content-length");
    return new NextResponse(null, {
        status: 200,
        headers: attachmentHeaders(lengthHeader ? Number(lengthHeader) : 0),
    });
}
