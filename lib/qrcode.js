/* WishBox — Self-Hosted MIT QR Code Encoder (ISO/IEC 18004, Byte Mode UTF-8)
 * Supports Versions 1–20, Error Correction Levels L, M, Q, H.
 * Based on Kazuhiko Arase's MIT-licensed QR Code algorithm.
 */
(function (global) {
  'use strict';

  const EXP_TABLE = new Array(256);
  const LOG_TABLE = new Array(256);
  for (let i = 0; i < 8; i++) EXP_TABLE[i] = 1 << i;
  for (let i = 8; i < 256; i++) {
    EXP_TABLE[i] = EXP_TABLE[i - 4] ^ EXP_TABLE[i - 5] ^ EXP_TABLE[i - 6] ^ EXP_TABLE[i - 8];
  }
  for (let i = 0; i < 255; i++) LOG_TABLE[EXP_TABLE[i]] = i;

  function glog(n) {
    if (n < 1) throw new Error('glog(' + n + ')');
    return LOG_TABLE[n];
  }

  function gexp(n) {
    while (n < 0) n += 255;
    while (n >= 256) n -= 255;
    return EXP_TABLE[n];
  }

  function QRPolynomial(num, shift) {
    let offset = 0;
    while (offset < num.length && num[offset] === 0) offset++;
    this.num = new Array(num.length - offset + shift);
    for (let i = 0; i < num.length - offset; i++) this.num[i] = num[i + offset];
    for (let i = num.length - offset; i < this.num.length; i++) this.num[i] = 0;
  }
  QRPolynomial.prototype.get = function (i) { return this.num[i]; };
  QRPolynomial.prototype.getLength = function () { return this.num.length; };
  QRPolynomial.prototype.multiply = function (e) {
    const num = new Array(this.getLength() + e.getLength() - 1).fill(0);
    for (let i = 0; i < this.getLength(); i++) {
      for (let j = 0; j < e.getLength(); j++) {
        num[i + j] ^= gexp(glog(this.get(i)) + glog(e.get(j)));
      }
    }
    return new QRPolynomial(num, 0);
  };
  QRPolynomial.prototype.mod = function (e) {
    if (this.getLength() - e.getLength() < 0) return this;
    const ratio = glog(this.get(0)) - glog(e.get(0));
    const num = this.num.slice();
    for (let i = 0; i < e.getLength(); i++) {
      num[i] ^= gexp(glog(e.get(i)) + ratio);
    }
    return new QRPolynomial(num, 0).mod(e);
  };

  function getErrorCorrectPolynomial(ecLength) {
    let a = new QRPolynomial([1], 0);
    for (let i = 0; i < ecLength; i++) {
      a = a.multiply(new QRPolynomial([1, gexp(i)], 0));
    }
    return a;
  }

  /* RS block tables for Versions 1..20, ordered [L, M, Q, H] per version */
  const RS_BLOCK_TABLE = [
    // V1
    [1, 26, 19], [1, 26, 16], [1, 26, 13], [1, 26, 9],
    // V2
    [1, 44, 34], [1, 44, 28], [1, 44, 22], [1, 44, 16],
    // V3
    [1, 70, 55], [1, 70, 44], [2, 35, 17], [2, 35, 13],
    // V4
    [1, 100, 80], [2, 50, 32], [2, 50, 24], [4, 25, 9],
    // V5
    [1, 134, 108], [2, 67, 43], [2, 33, 15, 2, 34, 16], [2, 33, 11, 2, 34, 12],
    // V6
    [2, 86, 68], [4, 43, 27], [4, 43, 19], [4, 43, 15],
    // V7
    [2, 98, 78], [4, 49, 31], [2, 32, 14, 4, 33, 15], [4, 39, 13, 1, 40, 14],
    // V8
    [2, 121, 97], [2, 60, 38, 2, 61, 39], [4, 40, 18, 2, 41, 19], [4, 40, 14, 2, 41, 15],
    // V9
    [2, 146, 116], [3, 58, 36, 2, 59, 37], [4, 36, 16, 4, 37, 17], [4, 36, 12, 4, 37, 13],
    // V10
    [2, 86, 68, 2, 87, 69], [4, 69, 43, 1, 70, 44], [6, 43, 19, 2, 44, 20], [6, 43, 15, 2, 44, 16],
    // V11
    [4, 101, 81], [1, 80, 50, 4, 81, 51], [4, 50, 22, 4, 51, 23], [3, 36, 12, 8, 37, 13],
    // V12
    [2, 116, 92, 2, 117, 93], [6, 58, 36, 2, 59, 37], [4, 46, 20, 6, 47, 21], [7, 42, 14, 4, 43, 15],
    // V13
    [4, 133, 107], [8, 59, 37, 1, 60, 38], [8, 44, 20, 4, 45, 21], [12, 33, 11, 4, 34, 12],
    // V14
    [3, 145, 115, 1, 146, 116], [4, 64, 40, 5, 65, 41], [11, 36, 16, 5, 37, 17], [11, 36, 12, 5, 37, 13],
    // V15
    [5, 109, 87, 1, 110, 88], [5, 65, 41, 5, 66, 42], [5, 54, 24, 7, 55, 25], [11, 36, 12, 7, 37, 13],
    // V16
    [5, 122, 98, 1, 123, 99], [7, 73, 45, 3, 74, 46], [15, 43, 19, 2, 44, 20], [3, 45, 15, 13, 46, 16],
    // V17
    [1, 135, 107, 5, 136, 108], [10, 74, 46, 1, 75, 47], [1, 50, 22, 15, 51, 23], [2, 42, 14, 17, 43, 15],
    // V18
    [5, 150, 120, 1, 151, 121], [9, 69, 43, 4, 70, 44], [17, 50, 22, 1, 51, 23], [2, 42, 14, 19, 43, 15],
    // V19
    [3, 141, 113, 4, 142, 114], [3, 70, 44, 11, 71, 45], [17, 47, 21, 4, 48, 22], [9, 39, 13, 16, 40, 14],
    // V20
    [3, 135, 107, 5, 136, 108], [3, 67, 41, 13, 68, 42], [15, 54, 24, 5, 55, 25], [15, 43, 15, 10, 44, 16]
  ];

  const PATTERN_POSITION_TABLE = [
    [],
    [6, 18], [6, 22], [6, 26], [6, 30], [6, 34],
    [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50], [6, 30, 54],
    [6, 32, 58], [6, 34, 62], [6, 26, 46, 66], [6, 26, 48, 70], [6, 26, 50, 74],
    [6, 30, 54, 78], [6, 30, 56, 82], [6, 30, 58, 86], [6, 34, 62, 90]
  ];

  const EC_LEVEL_INDEX = { L: 0, M: 1, Q: 2, H: 3 };
  const EC_FORMAT_BITS = { L: 1, M: 0, Q: 3, H: 2 };

  function getRSBlocks(typeNumber, ecLevel) {
    const idx = (typeNumber - 1) * 4 + EC_LEVEL_INDEX[ecLevel];
    const table = RS_BLOCK_TABLE[idx];
    const list = [];
    for (let i = 0; i < table.length; i += 3) {
      const count = table[i];
      const totalCount = table[i + 1];
      const dataCount = table[i + 2];
      for (let j = 0; j < count; j++) {
        list.push({ totalCount, dataCount });
      }
    }
    return list;
  }

  const G15 = (1 << 10) | (1 << 8) | (1 << 5) | (1 << 4) | (1 << 2) | (1 << 1) | 1;
  const G18 = (1 << 12) | (1 << 11) | (1 << 10) | (1 << 9) | (1 << 8) | (1 << 5) | (1 << 2) | 1;
  const G15_MASK = (1 << 14) | (1 << 12) | (1 << 10) | (1 << 4) | (1 << 1);

  function getBCHDigit(data) {
    let digit = 0;
    while (data !== 0) { digit++; data >>>= 1; }
    return digit;
  }

  function getBCHTypeInfo(data) {
    let d = data << 10;
    while (getBCHDigit(d) - getBCHDigit(G15) >= 0) {
      d ^= G15 << (getBCHDigit(d) - getBCHDigit(G15));
    }
    return ((data << 10) | d) ^ G15_MASK;
  }

  function getBCHTypeNumber(data) {
    let d = data << 12;
    while (getBCHDigit(d) - getBCHDigit(G18) >= 0) {
      d ^= G18 << (getBCHDigit(d) - getBCHDigit(G18));
    }
    return (data << 12) | d;
  }

  function getMask(maskPattern, i, j) {
    switch (maskPattern) {
      case 0: return (i + j) % 2 === 0;
      case 1: return i % 2 === 0;
      case 2: return j % 3 === 0;
      case 3: return (i + j) % 3 === 0;
      case 4: return (Math.floor(i / 2) + Math.floor(j / 3)) % 2 === 0;
      case 5: return ((i * j) % 2) + ((i * j) % 3) === 0;
      case 6: return (((i * j) % 2) + ((i * j) % 3)) % 2 === 0;
      case 7: return (((i * j) % 3) + ((i + j) % 2)) % 2 === 0;
      default: return false;
    }
  }

  function BitBuffer() {
    this.buffer = [];
    this.length = 0;
  }
  BitBuffer.prototype.put = function (num, length) {
    for (let i = 0; i < length; i++) {
      this.putBit(((num >>> (length - i - 1)) & 1) === 1);
    }
  };
  BitBuffer.prototype.putBit = function (bit) {
    const bufIndex = Math.floor(this.length / 8);
    if (this.buffer.length <= bufIndex) this.buffer.push(0);
    if (bit) this.buffer[bufIndex] |= 0x80 >>> (this.length % 8);
    this.length++;
  };

  function utf8Bytes(str) {
    if (typeof TextEncoder !== 'undefined') {
      return Array.from(new TextEncoder().encode(str));
    }
    const encoded = unescape(encodeURIComponent(str));
    const bytes = [];
    for (let i = 0; i < encoded.length; i++) bytes.push(encoded.charCodeAt(i));
    return bytes;
  }

  function pickTypeNumber(byteLen, ecLevel) {
    for (let v = 1; v <= 20; v++) {
      const blocks = getRSBlocks(v, ecLevel);
      const totalDataBytes = blocks.reduce((acc, b) => acc + b.dataCount, 0);
      const charCountBits = v < 10 ? 8 : 16;
      const neededBits = 4 + charCountBits + byteLen * 8;
      if (neededBits <= totalDataBytes * 8) return v;
    }
    throw new Error('Payload too long for QR code (max version 20).');
  }

  function createDataBytes(typeNumber, ecLevel, bytes) {
    const rsBlocks = getRSBlocks(typeNumber, ecLevel);
    const buffer = new BitBuffer();
    buffer.put(4, 4); // 8-bit byte mode
    buffer.put(bytes.length, typeNumber < 10 ? 8 : 16);
    for (let i = 0; i < bytes.length; i++) buffer.put(bytes[i], 8);

    const totalDataCount = rsBlocks.reduce((acc, b) => acc + b.dataCount, 0);
    if (buffer.length + 4 <= totalDataCount * 8) buffer.put(0, 4);
    while (buffer.length % 8 !== 0) buffer.putBit(false);

    while (buffer.buffer.length < totalDataCount) {
      buffer.put(0xec, 8);
      if (buffer.buffer.length >= totalDataCount) break;
      buffer.put(0x11, 8);
    }

    let offset = 0;
    let maxDcCount = 0;
    let maxEcCount = 0;
    const dcdata = [];
    const ecdata = [];

    for (let r = 0; r < rsBlocks.length; r++) {
      const dcCount = rsBlocks[r].dataCount;
      const ecCount = rsBlocks[r].totalCount - dcCount;
      maxDcCount = Math.max(maxDcCount, dcCount);
      maxEcCount = Math.max(maxEcCount, ecCount);

      const dc = new Array(dcCount);
      for (let i = 0; i < dcCount; i++) dc[i] = 0xff & buffer.buffer[i + offset];
      offset += dcCount;

      const rsPoly = getErrorCorrectPolynomial(ecCount);
      const rawPoly = new QRPolynomial(dc, rsPoly.getLength() - 1);
      const modPoly = rawPoly.mod(rsPoly);

      const ec = new Array(rsPoly.getLength() - 1);
      for (let i = 0; i < ec.length; i++) {
        const modIndex = i + modPoly.getLength() - ec.length;
        ec[i] = modIndex >= 0 ? modPoly.get(modIndex) : 0;
      }
      dcdata.push(dc);
      ecdata.push(ec);
    }

    const data = [];
    for (let i = 0; i < maxDcCount; i++) {
      for (let r = 0; r < rsBlocks.length; r++) {
        if (i < dcdata[r].length) data.push(dcdata[r][i]);
      }
    }
    for (let i = 0; i < maxEcCount; i++) {
      for (let r = 0; r < rsBlocks.length; r++) {
        if (i < ecdata[r].length) data.push(ecdata[r][i]);
      }
    }
    return data;
  }

  function buildMatrix(typeNumber, ecLevel, data, maskPattern) {
    const count = typeNumber * 4 + 17;
    const modules = Array.from({ length: count }, () => new Array(count).fill(null));

    function setupProbe(row, col) {
      for (let r = -1; r <= 7; r++) {
        if (row + r <= -1 || count <= row + r) continue;
        for (let c = -1; c <= 7; c++) {
          if (col + c <= -1 || count <= col + c) continue;
          const dark =
            (0 <= r && r <= 6 && (c === 0 || c === 6)) ||
            (0 <= c && c <= 6 && (r === 0 || r === 6)) ||
            (2 <= r && r <= 4 && 2 <= c && c <= 4);
          modules[row + r][col + c] = dark;
        }
      }
    }

    setupProbe(0, 0);
    setupProbe(count - 7, 0);
    setupProbe(0, count - 7);

    // Alignment patterns (must be placed before timing patterns so row/col 6 alignments are not skipped)
    const pos = PATTERN_POSITION_TABLE[typeNumber - 1];
    for (let i = 0; i < pos.length; i++) {
      for (let j = 0; j < pos.length; j++) {
        const row = pos[i];
        const col = pos[j];
        if (modules[row][col] !== null) continue;
        for (let r = -2; r <= 2; r++) {
          for (let c = -2; c <= 2; c++) {
            modules[row + r][col + c] =
              r === -2 || r === 2 || c === -2 || c === 2 || (r === 0 && c === 0);
          }
        }
      }
    }

    // Timing patterns
    for (let r = 8; r < count - 8; r++) {
      if (modules[r][6] === null) modules[r][6] = r % 2 === 0;
    }
    for (let c = 8; c < count - 8; c++) {
      if (modules[6][c] === null) modules[6][c] = c % 2 === 0;
    }

    // Version info (V7+)
    if (typeNumber >= 7) {
      const bits = getBCHTypeNumber(typeNumber);
      for (let i = 0; i < 18; i++) {
        const mod = ((bits >> i) & 1) === 1;
        modules[Math.floor(i / 3)][(i % 3) + count - 11] = mod;
        modules[(i % 3) + count - 11][Math.floor(i / 3)] = mod;
      }
    }

    // Format info
    const fmtBits = getBCHTypeInfo((EC_FORMAT_BITS[ecLevel] << 3) | maskPattern);
    for (let i = 0; i < 15; i++) {
      const mod = ((fmtBits >> i) & 1) === 1;
      if (i < 6) modules[i][8] = mod;
      else if (i < 8) modules[i + 1][8] = mod;
      else modules[count - 15 + i][8] = mod;

      if (i < 8) modules[8][count - i - 1] = mod;
      else if (i < 9) modules[8][15 - i - 1 + 1] = mod;
      else modules[8][15 - i - 1] = mod;
    }
    modules[count - 8][8] = true;

    // Map data bits
    let inc = -1;
    let row = count - 1;
    let bitIndex = 7;
    let byteIndex = 0;

    for (let col = count - 1; col > 0; col -= 2) {
      if (col === 6) col--;
      while (true) {
        for (let c = 0; c < 2; c++) {
          if (modules[row][col - c] === null) {
            let dark = false;
            if (byteIndex < data.length) {
              dark = ((data[byteIndex] >>> bitIndex) & 1) === 1;
            }
            if (getMask(maskPattern, row, col - c)) dark = !dark;
            modules[row][col - c] = dark;
            bitIndex--;
            if (bitIndex === -1) {
              byteIndex++;
              bitIndex = 7;
            }
          }
        }
        row += inc;
        if (row < 0 || count <= row) {
          row -= inc;
          inc = -inc;
          break;
        }
      }
    }

    return modules;
  }

  function calcLostPoint(modules) {
    const count = modules.length;
    let lost = 0;

    for (let r = 0; r < count; r++) {
      for (let c = 0; c < count; c++) {
        let sameCount = 0;
        const dark = modules[r][c];
        for (let dr = -1; dr <= 1; dr++) {
          if (r + dr < 0 || count <= r + dr) continue;
          for (let dc = -1; dc <= 1; dc++) {
            if (c + dc < 0 || count <= c + dc || (dr === 0 && dc === 0)) continue;
            if (dark === modules[r + dr][c + dc]) sameCount++;
          }
        }
        if (sameCount > 5) lost += 3 + sameCount - 5;
      }
    }

    for (let r = 0; r < count - 1; r++) {
      for (let c = 0; c < count - 1; c++) {
        const d = modules[r][c];
        if (d === modules[r + 1][c] && d === modules[r][c + 1] && d === modules[r + 1][c + 1]) {
          lost += 3;
        }
      }
    }

    let darkCount = 0;
    for (let r = 0; r < count; r++) {
      for (let c = 0; c < count; c++) {
        if (modules[r][c]) darkCount++;
      }
    }
    const ratio = Math.abs((100 * darkCount) / (count * count) - 50) / 5;
    lost += ratio * 10;
    return lost;
  }

  function encode(text, ecLevel) {
    const level = EC_LEVEL_INDEX[ecLevel] !== undefined ? ecLevel : 'M';
    const bytes = utf8Bytes(String(text));
    const typeNumber = pickTypeNumber(bytes.length, level);
    const data = createDataBytes(typeNumber, level, bytes);

    let bestMask = 0;
    let bestScore = Infinity;
    let bestModules = null;

    for (let mask = 0; mask < 8; mask++) {
      const m = buildMatrix(typeNumber, level, data, mask);
      const score = calcLostPoint(m);
      if (score < bestScore) {
        bestScore = score;
        bestMask = mask;
        bestModules = m;
      }
    }

    return {
      version: typeNumber,
      ecLevel: level,
      mask: bestMask,
      size: bestModules.length,
      modules: bestModules
    };
  }

  global.WishBoxQREncoder = Object.freeze({ encode });
})(typeof window !== 'undefined' ? window : globalThis);
