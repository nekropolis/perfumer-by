import { describe, expect, it } from "vitest";
import { isChunkLoadError } from "./chunk-load-error";

describe("isChunkLoadError", () => {
    it("detects the ChunkLoadError name", () => {
        expect(isChunkLoadError({ name: "ChunkLoadError", message: "Loading chunk 4798 failed." })).toBe(true);
    });

    it("detects chunk failures by message", () => {
        expect(isChunkLoadError({ name: "Error", message: "Failed to fetch dynamically imported module" })).toBe(true);
        expect(isChunkLoadError({ name: "TypeError", message: "Importing a module script failed." })).toBe(true);
    });

    it("leaves ordinary errors alone", () => {
        expect(isChunkLoadError({ name: "Error", message: "Cannot read properties of null" })).toBe(false);
        expect(isChunkLoadError({})).toBe(false);
    });
});
