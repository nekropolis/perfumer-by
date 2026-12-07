import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import ErrorPage from "./error";

function chunkError(): Error {
    const error = new Error("Loading chunk 4798 failed.");
    error.name = "ChunkLoadError";
    return error;
}

const noop = () => {};

describe("ErrorPage", () => {
    it("asks for a reload when the tab holds an old build", () => {
        const html = renderToStaticMarkup(<ErrorPage error={chunkError()} reset={noop} />);

        expect(html).toContain("Вышла новая версия");
        expect(html).toContain("Обновить страницу");
        expect(html).not.toContain("Повторить");
    });

    it("keeps the retry action for other errors", () => {
        const html = renderToStaticMarkup(<ErrorPage error={new Error("boom")} reset={noop} />);

        expect(html).toContain("Что-то пошло не так");
        expect(html).toContain("Повторить");
        expect(html).not.toContain("Вышла новая версия");
    });
});
