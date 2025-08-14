const allowedTypes = [
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'image/avif',
  'image/apng',                 // Animated PNG :contentReference[oaicite:1]{index=1}
  'image/gif',
  'image/svg+xml',
  'image/bmp',
  'image/tiff',
  'image/vnd.microsoft.icon',   // ICO favicon :contentReference[oaicite:2]{index=2}
  'image/x-icon',
  'image/heic',
  'image/heif',
  'image/avci',                 // HEIF with AVC compression :contentReference[oaicite:3]{index=3}
  'image/avcs',                 // HEIF image sequence :contentReference[oaicite:4]{index=4}
  'image/vnd.adobe.photoshop',  // PSD :contentReference[oaicite:5]{index=5}
  'image/vnd.djvu',            // DjVu :contentReference[oaicite:6]{index=6}
  'image/vnd.dwg',             // AutoCAD :contentReference[oaicite:7]{index=7}
  'image/vnd.dxf',             // DXF drawing :contentReference[oaicite:8]{index=8}
  'image/vnd.fastbidsheet',
  'image/vnd.fujixerox.edmics-mmr',
  'image/vnd.fujixerox.edmics-rlc',
  'image/vnd.ms-photo',        // MS Photo :contentReference[oaicite:9]{index=9}
  'image/vnd.net-fpx',
  'image/vnd.wap.wbmp',
  'image/vnd.xiff',            // XIFF :contentReference[oaicite:10]{index=10}
  'image/x-3ds',               // 3D Studio :contentReference[oaicite:11]{index=11}
  'image/x-pcx',               // PCX :contentReference[oaicite:12]{index=12}
  'image/x-pict',              // PICT :contentReference[oaicite:13]{index=13}
  'image/x-portable-anymap',   // PNM :contentReference[oaicite:14]{index=14}
  'image/x-portable-bitmap',   // PBM :contentReference[oaicite:15]{index=15}
  'image/x-portable-graymap',  // PGM :contentReference[oaicite:16]{index=16}
  'image/x-portable-pixmap',   // PPM :contentReference[oaicite:17]{index=17}
  'image/x-rgb',               // RGB :contentReference[oaicite:18]{index=18}
  'image/x-tga',               // TGA/TARGA :contentReference[oaicite:19]{index=19}
  'image/x-xbitmap',           // XBM :contentReference[oaicite:20]{index=20}
  'image/x-xpm',               // XPM :contentReference[oaicite:21]{index=21}
  'image/x-xwindowdump'        // XWD :contentReference[oaicite:22]{index=22}
];

export default async function parseImageInput(formData: FormData, prefix: string) {

    const type = formData.get(`${prefix}Type`);

    if (type !== 'file' && type !== 'url') {
        throw new Error(`${prefix}Type must be 'file' or 'url'`);
    }

    if (type === 'file') {
        const file = formData.get(`${prefix}File`);
        if (!(file instanceof File)) {
            throw new Error(`${prefix}File must be a File`);
        }

        if (!allowedTypes.includes(file.type)) {
            throw new Error(`${prefix}File type "${file.type}" is not allowed`);
        }
        return { source: 'file' as const, file };
    }

    if (type === 'url') {

        const raw = formData.get(`${prefix}URL`);
        if (typeof raw !== 'string') {
            throw new Error(`${prefix}URL must be a string`);
        }

        let parsed: URL;
        try {
            parsed = new URL(raw);
            if (!['http:', 'https:'].includes(parsed.protocol)) {
                throw new Error(`${prefix}URL must use http or https`);
            }
        } catch {
            throw new Error(`${prefix}URL must be a valid image URL`);
        }

        const res = await fetch(parsed.toString(), { method: 'HEAD' });
        const contentType = res.headers.get('content-type');
        if (!contentType?.startsWith('image/')) {
            throw new Error(`${prefix}URL does not point to an image`);
        }

        return { source: 'url' as const, url: parsed.toString() };

    }
}