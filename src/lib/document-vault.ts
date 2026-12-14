import type { DocumentFormat, StoredDocumentItem } from "@/types/directory";

const DB_NAME = "miul_tech_vault_v1";
const STORE_NAME = "documents";
const DB_VERSION = 1;
const MAX_FILE_BYTES = 25 * 1024 * 1024; // 25 MB per file

interface StoredRecord extends StoredDocumentItem {
  blob: Blob;
}

function openVaultDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === "undefined" || !("indexedDB" in window)) {
      reject(new Error("Browser storage is not available in this environment."));
      return;
    }

    const request = window.indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: "id" });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () =>
      reject(request.error ?? new Error("Unable to open local document vault."));
  });
}

export function detectDocumentFormat(file: File): DocumentFormat | null {
  const lowerName = file.name.toLowerCase();
  if (file.type === "application/pdf" || lowerName.endsWith(".pdf")) {
    return "PDF";
  }
  if (
    file.type === "application/msword" ||
    file.type ===
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
    lowerName.endsWith(".doc") ||
    lowerName.endsWith(".docx")
  ) {
    return "Word";
  }
  return null;
}

export function validateDocumentFile(file: File): {
  valid: boolean;
  format?: DocumentFormat;
  error?: string;
} {
  const format = detectDocumentFormat(file);
  if (!format) {
    return {
      valid: false,
      error: "Only PDF (.pdf) and Word (.doc, .docx) files are supported.",
    };
  }
  if (file.size === 0) {
    return {
      valid: false,
      error: "The selected file is empty.",
    };
  }
  if (file.size > MAX_FILE_BYTES) {
    return {
      valid: false,
      error: "File exceeds the 25 MB per-document browser storage limit.",
    };
  }
  return { valid: true, format };
}

export async function listLocalDocuments(): Promise<StoredDocumentItem[]> {
  const db = await openVaultDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readonly");
    const store = tx.objectStore(STORE_NAME);
    const req = store.getAll();

    req.onsuccess = () => {
      const records = (req.result as StoredRecord[]) ?? [];
      const items: StoredDocumentItem[] = records
        .map((rec) => ({
          id: rec.id,
          title: rec.title,
          description: rec.description,
          fileName: rec.fileName,
          format: rec.format,
          mimeType: rec.mimeType,
          sizeBytes: rec.sizeBytes,
          category: rec.category,
          addedAt: rec.addedAt,
          source: "local" as const,
        }))
        .sort((a, b) => b.addedAt.localeCompare(a.addedAt));
      resolve(items);
    };

    req.onerror = () =>
      reject(req.error ?? new Error("Failed to read saved documents."));
  });
}

export async function saveLocalDocument(params: {
  file: File;
  title: string;
  description: string;
  category: string;
  format: DocumentFormat;
}): Promise<StoredDocumentItem> {
  const db = await openVaultDb();
  const id = `doc-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const fallbackMime =
    params.format === "PDF"
      ? "application/pdf"
      : params.file.name.toLowerCase().endsWith(".docx")
        ? "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        : "application/msword";

  const record: StoredRecord = {
    id,
    title: params.title.trim() || params.file.name.replace(/\.[^.]+$/, ""),
    description:
      params.description.trim() ||
      `Saved ${params.format} document (${params.file.name}).`,
    fileName: params.file.name,
    format: params.format,
    mimeType: params.file.type || fallbackMime,
    sizeBytes: params.file.size,
    category: params.category,
    addedAt: new Date().toISOString().slice(0, 10),
    source: "local",
    blob: params.file,
  };

  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    const store = tx.objectStore(STORE_NAME);
    const req = store.put(record);

    req.onsuccess = () => {
      resolve({
        id: record.id,
        title: record.title,
        description: record.description,
        fileName: record.fileName,
        format: record.format,
        mimeType: record.mimeType,
        sizeBytes: record.sizeBytes,
        category: record.category,
        addedAt: record.addedAt,
        source: "local",
      });
    };

    req.onerror = () =>
      reject(req.error ?? new Error("Failed to save document locally."));
  });
}

export async function getLocalDocumentBlob(id: string): Promise<Blob | null> {
  const db = await openVaultDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readonly");
    const store = tx.objectStore(STORE_NAME);
    const req = store.get(id);

    req.onsuccess = () => {
      const record = req.result as StoredRecord | undefined;
      resolve(record?.blob ?? null);
    };

    req.onerror = () =>
      reject(req.error ?? new Error("Failed to load document file."));
  });
}

export async function deleteLocalDocument(id: string): Promise<void> {
  const db = await openVaultDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    const store = tx.objectStore(STORE_NAME);
    const req = store.delete(id);

    req.onsuccess = () => resolve();
    req.onerror = () =>
      reject(req.error ?? new Error("Failed to remove document."));
  });
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
