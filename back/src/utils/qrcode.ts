import QRCode from 'qrcode';

export function qrDataUrl(text: string): Promise<string> {
  return QRCode.toDataURL(text, { margin: 1, width: 300 });
}

export function qrBuffer(text: string): Promise<Buffer> {
  return QRCode.toBuffer(text, { margin: 1, width: 300 });
}
