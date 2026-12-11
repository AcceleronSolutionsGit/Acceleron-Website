import { createServerFn } from "@tanstack/react-start";
import { requireAuth } from "./auth";
import fs from "fs/promises";
import path from "path";
import crypto from "crypto";

const MAX_UPLOAD_BYTES = 10 * 1024 * 1024; // 10 MB

const ALLOWED_EXTENSIONS = new Set([".png", ".jpg", ".jpeg", ".webp", ".gif", ".pdf"]);

const ALLOWED_MIME_TYPES: Record<string, string[]> = {
  "image/png": [".png"],
  "image/jpeg": [".jpg", ".jpeg"],
  "image/webp": [".webp"],
  "image/gif": [".gif"],
  "application/pdf": [".pdf"],
};

function matchesMagicBytes(buffer: Buffer, ext: string): boolean {
  if (buffer.length < 4) return false;
  switch (ext) {
    case ".png":
      return buffer.subarray(0, 4).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47]));
    case ".jpg":
    case ".jpeg":
      return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
    case ".gif":
      return buffer.subarray(0, 4).toString("ascii") === "GIF8";
    case ".webp":
      return (
        buffer.length >= 12 &&
        buffer.subarray(0, 4).toString("ascii") === "RIFF" &&
        buffer.subarray(8, 12).toString("ascii") === "WEBP"
      );
    case ".pdf":
      return buffer.subarray(0, 4).toString("ascii") === "%PDF";
    default:
      return false;
  }
}

export const uploadFileFn = createServerFn({ method: "POST" })
  .validator((data: { filename: string; base64Data: string; mimeType: string }) => data)
  .handler(async ({ data }) => {
    try {
      // Require at least EDITOR role to upload files
      await requireAuth(["EDITOR"]);

      const { filename, base64Data, mimeType } = data;
      const ext = path.extname(filename).toLowerCase();
      const normalizedMime = mimeType.toLowerCase().trim();

      // Block HTML, SVG, JS, and unknown executable extensions/MIME types
      if (!ALLOWED_EXTENSIONS.has(ext)) {
        return { error: `Unsupported file extension "${ext || "none"}". Allowed: png, jpg, jpeg, webp, gif, pdf.` };
      }

      const validExtsForMime = ALLOWED_MIME_TYPES[normalizedMime];
      if (!validExtsForMime || !validExtsForMime.includes(ext)) {
        return { error: `Invalid or mismatched MIME type "${mimeType}".` };
      }

      // Clean up filename and ensure unique
      const baseName = path.basename(filename, path.extname(filename)).replace(/[^a-zA-Z0-9]/g, "-") || "upload";
      const uniqueFilename = `${baseName.slice(0, 64)}-${crypto.randomBytes(4).toString("hex")}${ext}`;

      const uploadDir = path.resolve(process.cwd(), "public", "uploads");
      const filePath = path.resolve(uploadDir, uniqueFilename);
      if (!filePath.startsWith(uploadDir + path.sep)) {
        return { error: "Invalid upload destination path." };
      }

      const base64Content = base64Data.replace(/^data:[A-Za-z0-9.+-]+\/[A-Za-z0-9.+-]+;base64,/, "");
      const buffer = Buffer.from(base64Content, "base64");

      if (buffer.length === 0 || buffer.length > MAX_UPLOAD_BYTES) {
        return { error: "File is empty or exceeds the 10 MB upload limit." };
      }

      if (!matchesMagicBytes(buffer, ext)) {
        return { error: "File contents do not match the declared file type." };
      }

      await fs.mkdir(uploadDir, { recursive: true });
      await fs.writeFile(filePath, buffer);

      return { success: true, url: `/uploads/${uniqueFilename}` };
    } catch (err: any) {
      console.error("Upload error:", err);
      return { error: err.message || "Failed to upload file" };
    }
  });
