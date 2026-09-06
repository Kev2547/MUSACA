/**
 * Image Compression Utility (Client-side)
 * Uses HTML5 Canvas to resize and compress photos before upload.
 * Reduces 5MB-10MB phone camera photos down to 150KB-350KB with high visual fidelity.
 */

export interface CompressionOptions {
  maxWidth?: number;
  maxHeight?: number;
  quality?: number; // 0.1 to 1.0 (default 0.82)
  outputType?: "image/jpeg" | "image/webp";
}

export interface CompressionResult {
  file: File;
  originalSize: number;
  compressedSize: number;
  ratio: number; // percentage saved, e.g. 85 for -85%
  width: number;
  height: number;
}

export async function compressImage(
  file: File,
  options: CompressionOptions = {}
): Promise<CompressionResult> {
  // If file is not an image (e.g. video or document), return original
  if (!file.type.startsWith("image/")) {
    return {
      file,
      originalSize: file.size,
      compressedSize: file.size,
      ratio: 0,
      width: 0,
      height: 0,
    };
  }

  const {
    maxWidth = 1600,
    maxHeight = 1200,
    quality = 0.82,
    outputType = "image/jpeg",
  } = options;

  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);

    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target?.result as string;

      img.onload = () => {
        let width = img.width;
        let height = img.height;

        // Calculate aspect ratio scale
        if (width > maxWidth || height > maxHeight) {
          const scale = Math.min(maxWidth / width, maxHeight / height);
          width = Math.round(width * scale);
          height = Math.round(height * scale);
        }

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("Impossible de créer le contexte canvas."));
          return;
        }

        // Draw image with smooth filtering
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(img, 0, 0, width, height);

        canvas.toBlob(
          (blob) => {
            if (!blob) {
              reject(new Error("Erreur lors de la compression de l'image."));
              return;
            }

            // Only use compressed if it's actually smaller
            const originalSize = file.size;
            const compressedSize = blob.size;

            let finalFile: File;
            if (compressedSize < originalSize) {
              const extension = outputType === "image/webp" ? ".webp" : ".jpg";
              const newName = file.name.replace(/\.[^/.]+$/, "") + extension;
              finalFile = new File([blob], newName, { type: outputType });
            } else {
              finalFile = file;
            }

            const savedBytes = originalSize - finalFile.size;
            const ratio = savedBytes > 0 ? Math.round((savedBytes / originalSize) * 100) : 0;

            resolve({
              file: finalFile,
              originalSize,
              compressedSize: finalFile.size,
              ratio,
              width,
              height,
            });
          },
          outputType,
          quality
        );
      };

      img.onerror = () => {
        reject(new Error("Impossible de charger l'image pour la compression."));
      };
    };

    reader.onerror = () => {
      reject(new Error("Erreur de lecture du fichier image."));
    };
  });
}

export function formatFileSize(bytes: number): string {
  if (bytes === 0) return "0 Ko";
  const k = 1024;
  if (bytes < k) return `${bytes} o`;
  const kb = bytes / k;
  if (kb < k) return `${kb.toFixed(1)} Ko`;
  const mb = kb / k;
  return `${mb.toFixed(2)} Mo`;
}
