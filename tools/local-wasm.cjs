// Squoosh's WASM loader needs filesystem reads in both Node and its workers.
globalThis.fetch = undefined;
delete globalThis.navigator;
