import assert from "node:assert";
import { validateFile } from "./file.validation.ts";

assert.strictEqual(validateFile("a.pdf", "application/pdf", 100), null);
assert.strictEqual(validateFile("", "application/pdf", 100), "Filename is required");
assert.strictEqual(validateFile("big.pdf", "application/pdf", 11 * 1024 * 1024), "File exceeds 10 MB limit");
assert.strictEqual(validateFile("empty.txt", "text/plain", 0), "File is empty");
assert.strictEqual(validateFile("x.exe", "application/pdf", 100), "Unsupported file extension");
assert.strictEqual(validateFile("x.pdf", "application/exe", 100), "Unsupported MIME type");
assert.strictEqual(validateFile("report.doc", "application/msword", 5000), null);

console.log("All validateFile tests passed");
