import type * as Pdf from "@react-pdf/renderer";
import { describe, expect, it, vi } from "vitest";

import { resumeResponse } from "./render";

const failing = vi.hoisted(() => ({ next: false }));
vi.mock("@react-pdf/renderer", async (importOriginal) => {
  const actual = await importOriginal<typeof Pdf>();
  return {
    ...actual,
    renderToBuffer: (...args: Parameters<typeof actual.renderToBuffer>) => {
      if (failing.next) {
        failing.next = false;
        return Promise.reject(new Error("font"));
      }
      return actual.renderToBuffer(...args);
    },
  };
});

const live = { repos: {}, packages: {} };

describe("resumeResponse", () => {
  it("answers with the PDF in the reader's language", async () => {
    const response = await resumeResponse("es", live);

    expect(response.status).toBe(200);
    expect(response.headers.get("Content-Type")).toBe("application/pdf");
    expect(response.headers.get("Content-Disposition")).toBe(
      'inline; filename="Dario-Matias-Curriculum.pdf"',
    );
    const bytes = new Uint8Array(await response.arrayBuffer());
    expect(new TextDecoder().decode(bytes.slice(0, 5))).toBe("%PDF-");
  }, 30_000);

  it("explains in the reader's language when rendering fails", async () => {
    failing.next = true;

    const response = await resumeResponse("pt-BR", live);

    expect(response.status).toBe(503);
    expect(await response.text()).toBe(
      "Currículo temporariamente indisponível.",
    );
  });
});
