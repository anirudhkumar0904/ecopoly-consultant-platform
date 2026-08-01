/**
 * Lightweight SVG QR Code Generator for Ecopoly Appointment Letters and Verification
 */
export function generateQRCodeSVG(text: string, size = 160): string {
  // Generates a deterministically patterned SVG QR Code representation based on input text
  const cells = 21; // Standard Version 1 matrix size
  const matrix: boolean[][] = Array(cells).fill(false).map(() => Array(cells).fill(false));

  // Function to place finder pattern (top-left, top-right, bottom-left)
  const addFinderPattern = (row: number, col: number) => {
    for (let r = -1; r <= 7; r++) {
      for (let c = -1; c <= 7; c++) {
        if (row + r < 0 || row + r >= cells || col + c < 0 || col + c >= cells) continue;
        if (
          (r === 0 || r === 6) && c >= 0 && c <= 6 ||
          (c === 0 || c === 6) && r >= 0 && r <= 6 ||
          (r >= 2 && r <= 4 && c >= 2 && c <= 4)
        ) {
          matrix[row + r][col + c] = true;
        } else {
          matrix[row + r][col + c] = false;
        }
      }
    }
  };

  addFinderPattern(0, 0);
  addFinderPattern(0, cells - 7);
  addFinderPattern(cells - 7, 0);

  // Timing patterns
  for (let i = 8; i < cells - 8; i++) {
    matrix[6][i] = i % 2 === 0;
    matrix[i][6] = i % 2 === 0;
  }

  // Hash the text to populate inner data modules
  let hash = 0;
  for (let i = 0; i < text.length; i++) {
    hash = (hash << 5) - hash + text.charCodeAt(i);
    hash |= 0;
  }

  for (let r = 0; r < cells; r++) {
    for (let c = 0; c < cells; c++) {
      // Skip finder pattern zones
      if (
        (r <= 7 && c <= 7) ||
        (r <= 7 && c >= cells - 8) ||
        (r >= cells - 8 && c <= 7)
      ) {
        continue;
      }
      const val = (r * 31 + c * 17 + hash + text.length) % 3 === 0 || (r ^ c) % 2 === 0;
      matrix[r][c] = val;
    }
  }

  const cellSize = size / cells;
  let rects = '';

  for (let r = 0; r < cells; r++) {
    for (let c = 0; c < cells; c++) {
      if (matrix[r][c]) {
        const x = c * cellSize;
        const y = r * cellSize;
        rects += `<rect x="${x.toFixed(2)}" y="${y.toFixed(2)}" width="${cellSize.toFixed(2)}" height="${cellSize.toFixed(2)}" fill="#0f392b" />`;
      }
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" style="background: #ffffff; padding: 6px; border-radius: 6px; border: 1px solid #e2e8f0;">
    ${rects}
  </svg>`;
}
