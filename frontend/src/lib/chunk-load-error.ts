const CHUNK_LOAD_ERROR_PATTERN =
    /(?:Loading chunk\s+\d+\s+failed|Failed to fetch dynamically imported module|Importing a module script failed|error loading dynamically imported module)/i;

/**
 * Ошибка загрузки чанка: вкладка держит сборку, чанки которой уже удалены деплоем.
 * Помогает только полная перезагрузка страницы, reset() бесполезен.
 */
export function isChunkLoadError(error: { name?: string; message?: string }): boolean {
    if (error.name === "ChunkLoadError") {
        return true;
    }

    return CHUNK_LOAD_ERROR_PATTERN.test(error.message ?? "");
}
