export async function sha256Hex(file) {
  const buffer = await file.arrayBuffer();
  const hashBuffer = await crypto.subtle.digest("SHA-256", buffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hex = hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
  return `0x${hex}`;
}

export function classifyFile(file) {
  const name = file.name.toLowerCase();
  const type = file.type.toLowerCase();

  if (name.endsWith(".pdf") || type.includes("pdf")) {
    if (name.includes("certificate")) return "Likely certificate document";
    if (name.includes("legal") || name.includes("agreement")) return "Likely legal PDF";
    return "General PDF document";
  }

  if (type.startsWith("image/") || /\.(png|jpg|jpeg|webp)$/.test(name)) {
    return "Image file";
  }

  if (/\.(doc|docx|txt|rtf)$/.test(name) || type.includes("word") || type.includes("text")) {
    return "Text or word-processing document";
  }

  return "Uncategorized file";
}
