import { renderToBuffer } from "@react-pdf/renderer";

import type { Locale } from "@/i18n/locales";
import type { LiveData } from "@/lib/live-data";

import { resumeData } from "./data";
import { ResumeDocument } from "./document";

/**
 * The résumé as a PDF response. Live numbers are optional, and a failed
 * render answers 503 with a short message in the reader's language.
 */
export async function resumeResponse(locale: Locale, live: LiveData) {
  const data = resumeData(locale, live);
  try {
    const buffer = await renderToBuffer(<ResumeDocument data={data} />);
    return new Response(new Uint8Array(buffer), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `inline; filename="${data.filename}"`,
        "Cache-Control":
          "public, max-age=0, s-maxage=86400, stale-while-revalidate",
      },
    });
  } catch {
    return new Response(data.copy.unavailable, {
      status: 503,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }
}
