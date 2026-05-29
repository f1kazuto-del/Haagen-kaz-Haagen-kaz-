/**
 * Utility functions for custom mouse cursors.
 */

/**
 * Convert a base64 Data URL to an ArrayBuffer.
 */
export function dataURLToArrayBuffer(dataURL: string): ArrayBuffer {
  const parts = dataURL.split(',');
  if (parts.length < 2) {
    throw new Error('Invalid Data URL');
  }
  const binaryString = atob(parts[1]);
  const length = binaryString.length;
  const buffer = new ArrayBuffer(length);
  const view = new Uint8Array(buffer);
  for (let i = 0; i < length; i++) {
    view[i] = binaryString.charCodeAt(i);
  }
  return buffer;
}

/**
 * Downloads a binary Windows .CUR cursor file containing raw PNG data and hotspot data.
 */
export function downloadCurFile(
  pngDataUrl: string,
  hotspotX: number,
  hotspotY: number,
  size: number,
  filename: string = 'custom_cursor.cur'
) {
  try {
    const arrayBuffer = dataURLToArrayBuffer(pngDataUrl);
    
    const headerAndEntrySize = 22;
    const totalSize = headerAndEntrySize + arrayBuffer.byteLength;
    const buffer = new ArrayBuffer(totalSize);
    const view = new DataView(buffer);

    // ICONHEADER structure (6 bytes)
    view.setUint16(0, 0, true); // Reserved (always 0)
    view.setUint16(2, 2, true); // Resource Type (2 for CUR, 1 for ICO)
    view.setUint16(4, 1, true); // Number of images in directory (1)

    // ICONDIRENTRY structure (16 bytes)
    view.setUint8(6, size >= 256 ? 0 : size); // Width
    view.setUint8(7, size >= 256 ? 0 : size); // Height
    view.setUint8(8, 0); // Color count (0 since we're using >=8bpp PNG)
    view.setUint8(9, 0); // Reserved (always 0)
    
    // For cursors, word at 10 is X hotspot, word at 12 is Y hotspot (instead of colors/planes)
    view.setUint16(10, Math.min(size - 1, Math.max(0, hotspotX)), true); // X Hotspot
    view.setUint16(12, Math.min(size - 1, Math.max(0, hotspotY)), true); // Y Hotspot
    
    view.setUint32(14, arrayBuffer.byteLength, true); // Size of image data in bytes
    view.setUint32(18, headerAndEntrySize, true); // Offset of image data from beginning of file

    // Copy PNG image bytes into the rest of the buffer
    const u8Dst = new Uint8Array(buffer, headerAndEntrySize);
    const u8Src = new Uint8Array(arrayBuffer);
    u8Dst.set(u8Src);

    // Trigger download
    const blob = new Blob([buffer], { type: 'application/octet-stream' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  } catch (error) {
    console.error('Failed to generate .CUR file:', error);
    alert('Failed to generate file. Make sure the cursor image is valid.');
  }
}

/**
 * Render a SVG string to a PNG Data URL using HTML5 Canvas.
 */
export function renderSvgToPng(svgString: string, size: number): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);
    
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, size, size);
        ctx.drawImage(img, 0, 0, size, size);
        const dataUrl = canvas.toDataURL('image/png');
        URL.revokeObjectURL(url);
        resolve(dataUrl);
      } else {
        URL.revokeObjectURL(url);
        reject(new Error('Canvas context not available'));
      }
    };
    img.onerror = (err) => {
      URL.revokeObjectURL(url);
      reject(err);
    };
    img.src = url;
  });
}

/**
 * Clean and scale an uploaded image to a square standard cursor size, returning a standard PNG Data URL.
 */
export function processUploadedImage(
  file: File,
  targetSize: number
): Promise<{ dataUrl: string; width: number; height: number }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        
        // Cursors are best represented as squares at standard sizes: 32x32, 48x48, etc.
        canvas.width = targetSize;
        canvas.height = targetSize;
        
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Failed to create canvas context'));
          return;
        }

        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.clearRect(0, 0, targetSize, targetSize);

        // Center scale preserving aspect ratio
        const srcWidth = img.width;
        const srcHeight = img.height;
        const maxSrcDim = Math.max(srcWidth, srcHeight);
        
        const drawWidth = (srcWidth / maxSrcDim) * targetSize;
        const drawHeight = (srcHeight / maxSrcDim) * targetSize;
        const offsetX = (targetSize - drawWidth) / 2;
        const offsetY = (targetSize - drawHeight) / 2;

        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
        
        const dataUrl = canvas.toDataURL('image/png');
        resolve({ dataUrl, width: targetSize, height: targetSize });
      };
      
      img.onerror = (err) => {
        reject(err);
      };
      
      if (event.target?.result) {
        img.src = event.target.result as string;
      } else {
        reject(new Error('FileReader returned empty result'));
      }
    };
    reader.onerror = (err) => {
      reject(err);
    };
    reader.readAsDataURL(file);
  });
}
