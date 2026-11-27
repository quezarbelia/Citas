import { Dec10BookingCache } from '../types';

export const DEC10_CACHE_KEY = 'citas_dec10_booking_cache_v3';

// 1. Correo principal por defecto (invisible en la interfaz de usuario)
export const PRIMARY_RECIPIENT_EMAIL = 'gabrielqva.10@gmail.com';

// 2. Segundo correo por defecto (cuando lo tengas, solo se coloca aquí y se enviará en automático también)
export const DEFAULT_SECONDARY_RECIPIENT_EMAIL = '';

export const defaultDec10BookingCache: Dec10BookingCache = {
  packageType: 'consentida',
  confirmed: false,
  spaTreatment: 'Masaje relajante',
  friday11Time: '12:00 PM',
  saturday12ManicureTime: '2:00 PM',
  sunday13Plan: 'Tarde relajante • Jacuzzi, velas y muchos besos',
  sunday13DinnerTime: 'Domingo 13 a las 3:00 PM',
  restaurantPlace: 'Itálico',
  loveNote: '',
  primaryEmail: PRIMARY_RECIPIENT_EMAIL,
  secondaryEmail: DEFAULT_SECONDARY_RECIPIENT_EMAIL,
  emailSentStatus: 'idle',
};

export function getTicketFolio(booking: Dec10BookingCache): string {
  const pkgCode = booking.packageType === 'cena' ? 'VEL' : 'SPA';
  return `AG-10DIC-${pkgCode}`;
}

export function loadDec10BookingCache(): Dec10BookingCache {
  if (typeof window === 'undefined') return defaultDec10BookingCache;
  try {
    const raw =
      localStorage.getItem(DEC10_CACHE_KEY) ||
      localStorage.getItem('citas_dec10_booking_cache_v2');
    if (!raw) {
      return defaultDec10BookingCache;
    }
    const parsed = JSON.parse(raw);
    return {
      ...defaultDec10BookingCache,
      ...parsed,
      packageType:
        parsed.packageType === 'cena' || parsed.packageType === 'consentida'
          ? parsed.packageType
          : 'consentida',
      primaryEmail: PRIMARY_RECIPIENT_EMAIL,
      secondaryEmail:
        parsed.secondaryEmail || DEFAULT_SECONDARY_RECIPIENT_EMAIL,
    };
  } catch {
    return defaultDec10BookingCache;
  }
}

export function saveDec10BookingCache(data: Dec10BookingCache): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(DEC10_CACHE_KEY, JSON.stringify(data));
    localStorage.setItem('citas_dec10_booking_cache_v2', JSON.stringify(data));
  } catch {
    // Ignore storage quota errors
  }
}

// Helper to draw rounded rectangle on HTML5 Canvas
function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number
) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

/**
 * Generates an exact visual replica of the Ticket Oficial de Cumpleaños on an HTML5 Canvas
 * and returns a high-resolution PNG Blob + DataURL so it can be attached to the email and downloaded.
 */
export async function generateTicketImageBlob(
  booking: Dec10BookingCache
): Promise<{ blob: Blob | null; dataUrl: string }> {
  if (typeof document === 'undefined') {
    return { blob: null, dataUrl: '' };
  }

  const canvas = document.createElement('canvas');
  const W = 800;
  const H = 1140;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return { blob: null, dataUrl: '' };

  const isConsentida = booking.packageType !== 'cena';
  const folio = getTicketFolio(booking);

  // 1. Editorial Warm Cream Grid Background (#FAF5EC)
  ctx.fillStyle = '#FAF5EC';
  ctx.fillRect(0, 0, W, H);

  ctx.strokeStyle = 'rgba(104, 40, 50, 0.055)';
  ctx.lineWidth = 1;
  for (let gx = 0; gx < W; gx += 32) {
    ctx.beginPath();
    ctx.moveTo(gx, 0);
    ctx.lineTo(gx, H);
    ctx.stroke();
  }
  for (let gy = 0; gy < H; gy += 32) {
    ctx.beginPath();
    ctx.moveTo(0, gy);
    ctx.lineTo(W, gy);
    ctx.stroke();
  }

  // 2. Main Ticket Outer Card (#FFFDF9 with #682832 border)
  const cardX = 48;
  const cardY = 40;
  const cardW = W - 96;
  const cardH = H - 80;

  ctx.save();
  ctx.shadowColor = 'rgba(46, 26, 30, 0.14)';
  ctx.shadowBlur = 28;
  ctx.shadowOffsetY = 10;
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 38);
  ctx.fillStyle = '#FFFDF9';
  ctx.fill();
  ctx.restore();

  // 3. Top Deep Burgundy Header (#682832)
  const headerH = 265;
  ctx.save();
  drawRoundedRect(ctx, cardX, cardY, cardW, headerH, 36);
  ctx.fillStyle = '#682832';
  ctx.fill();
  // Square bottom of header
  ctx.fillRect(cardX, cardY + headerH - 36, cardW, 36);
  ctx.restore();

  // Outer Border of entire Ticket
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 38);
  ctx.strokeStyle = '#682832';
  ctx.lineWidth = 4;
  ctx.stroke();

  // Perforated Ticket Side Cutouts
  const cutY = cardY + headerH;
  [cardX, cardX + cardW].forEach((cx) => {
    ctx.beginPath();
    ctx.arc(cx, cutY, 18, 0, Math.PI * 2);
    ctx.fillStyle = '#FAF5EC';
    ctx.fill();
    ctx.strokeStyle = '#682832';
    ctx.lineWidth = 3.5;
    ctx.stroke();
  });

  // 4. Minimalist Gerbera Emblem inside Arch Pedestal in Header
  const archW = 84;
  const archH = 88;
  const archX = W / 2 - archW / 2;
  const archY = cardY + 22;

  drawRoundedRect(ctx, archX, archY, archW, archH, 36);
  ctx.fillStyle = '#FAF5EC';
  ctx.fill();
  ctx.strokeStyle = '#E9C46A';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Draw Minimalist Gerbera Petals at center of Arch
  const flX = W / 2;
  const flY = archY + 44;
  for (let i = 0; i < 12; i++) {
    const angle = (i * 30 * Math.PI) / 180;
    ctx.save();
    ctx.translate(flX, flY);
    ctx.rotate(angle);
    ctx.beginPath();
    ctx.ellipse(0, -16, 5.5, 13, 0, 0, Math.PI * 2);
    ctx.fillStyle = i % 2 === 0 ? '#682832' : '#F1B5B8';
    ctx.fill();
    ctx.restore();
  }
  ctx.beginPath();
  ctx.arc(flX, flY, 9, 0, Math.PI * 2);
  ctx.fillStyle = '#E9C46A';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(flX, flY, 4.5, 0, Math.PI * 2);
  ctx.fillStyle = '#682832';
  ctx.fill();

  // 5. Golden Folio Badge Pill
  const pillW = 240;
  const pillH = 30;
  const pillX = W / 2 - pillW / 2;
  const pillY = archY + archH + 14;
  drawRoundedRect(ctx, pillX, pillY, pillW, pillH, 15);
  ctx.fillStyle = '#E9C46A';
  ctx.fill();

  ctx.fillStyle = '#2E1A1E';
  ctx.font = 'bold 13px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`TICKET OFICIAL #${folio}`, W / 2, pillY + 20);

  // Header Title & Subtitle
  ctx.fillStyle = '#FFFDF9';
  ctx.font = 'bold 32px Georgia, "Playfair Display", serif';
  ctx.fillText('¡Feliz Cumpleaños, Mi Amor!', W / 2, pillY + 64);

  ctx.fillStyle = '#F7EAE4';
  ctx.font = '15px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(
    '10 de Diciembre • Tu elección quedó reservada y confirmada',
    W / 2,
    pillY + 92
  );

  // 6. Perforated Dashed Divider Strip
  const stripY = cardY + headerH;
  const stripH = 44;
  ctx.fillStyle = '#FAF5EC';
  ctx.fillRect(cardX + 4, stripY, cardW - 8, stripH);

  ctx.setLineDash([8, 6]);
  ctx.strokeStyle = 'rgba(104, 40, 50, 0.35)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cardX + 24, stripY + stripH);
  ctx.lineTo(cardX + cardW - 24, stripY + stripH);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = '#682832';
  ctx.font = 'bold 13px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('EXPERIENCIA SELECCIONADA', cardX + 36, stripY + 27);

  ctx.fillStyle = '#15803D';
  ctx.textAlign = 'right';
  ctx.fillText('✓ CONFIRMADO', cardX + cardW - 36, stripY + 27);

  // 7. Selected Package Banner Box
  let curY = stripY + stripH + 26;
  const innerX = cardX + 36;
  const innerW = cardW - 72;

  drawRoundedRect(ctx, innerX, curY, innerW, 88, 22);
  ctx.fillStyle = '#F7EAE4';
  ctx.fill();
  ctx.strokeStyle = '#F1B5B8';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#682832';
  ctx.font = 'bold 12px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('TU REGALO ELEGIDO', innerX + 24, curY + 30);

  ctx.fillStyle = '#2E1A1E';
  ctx.font = 'bold 26px Georgia, "Playfair Display", serif';
  ctx.fillText(
    isConsentida ? '✨ Paquete Consentida' : '🍷 Paquete Velada Romántica',
    innerX + 24,
    curY + 64
  );

  curY += 110;

  // 8. Itinerary Rows
  const drawItineraryCard = (
    badge: string,
    badgeBg: string,
    boxBg: string,
    boxBorder: string,
    labelColor: string,
    topLabel: string,
    mainTitle: string,
    subText: string,
    isDarkBox = false
  ) => {
    const boxH = 100;
    drawRoundedRect(ctx, innerX, curY, innerW, boxH, 22);
    ctx.fillStyle = boxBg;
    ctx.fill();
    ctx.strokeStyle = boxBorder;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Left Day Badge
    drawRoundedRect(ctx, innerX + 18, curY + 20, 62, 60, 16);
    ctx.fillStyle = badgeBg;
    ctx.fill();

    ctx.fillStyle = isDarkBox ? '#2E1A1E' : '#FFFDF9';
    ctx.font = 'bold 14px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(badge, innerX + 49, curY + 55);

    // Text Content
    const textX = innerX + 98;
    ctx.textAlign = 'left';
    ctx.fillStyle = labelColor;
    ctx.font = 'bold 12px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(topLabel.toUpperCase(), textX, curY + 28);

    ctx.fillStyle = isDarkBox ? '#FFFDF9' : '#2E1A1E';
    ctx.font = 'bold 21px Georgia, "Playfair Display", serif';
    ctx.fillText(mainTitle, textX, curY + 56);

    ctx.fillStyle = isDarkBox ? '#F7EAE4' : labelColor;
    ctx.font = 'bold 14px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(subText, textX, curY + 80);

    curY += boxH + 16;
  };

  if (isConsentida) {
    drawItineraryCard(
      'Vie 11',
      '#682832',
      '#FAF5EC',
      '#E6D7C8',
      '#682832',
      'Viernes 11 • Spa & Cuidado',
      booking.spaTreatment,
      `⏰ Horario reservado: ${booking.friday11Time}`
    );

    drawItineraryCard(
      'Sáb 12',
      '#48634E',
      '#EDF3EC',
      '#B2CBB3',
      '#48634E',
      'Sábado 12 • Tus Manos',
      'Cita de Manicure 💅',
      `⏰ Horario reservado: ${booking.saturday12ManicureTime}`
    );

    drawItineraryCard(
      'Dom 13',
      '#E9C46A',
      '#682832',
      '#E9C46A',
      '#E9C46A',
      'Domingo 13 • Jacuzzi & Relax',
      '"Tarde relajante" • Jacuzzi',
      '🛁 Jacuzzi, velas y muchos besos',
      true
    );

    drawItineraryCard(
      'Dress',
      '#682832',
      '#F7EAE4',
      '#F1B5B8',
      '#682832',
      'Requisitos & Código de Vestimenta',
      'Ganas de relajarse ✨',
      '👗 Código de vestimenta: Ropa sexy y cómoda'
    );
  } else {
    drawItineraryCard(
      'Dom 13',
      '#682832',
      '#FAF5EC',
      '#E6D7C8',
      '#682832',
      'Fecha y Horario de nuestra Velada',
      'Domingo 13 a las 3:00 de la tarde',
      '⏰ 3:00 PM Reservado para nosotros'
    );

    drawItineraryCard(
      'Cena',
      '#48634E',
      '#EDF3EC',
      '#B2CBB3',
      '#48634E',
      'Lugar elegido para ir a comer',
      `🍽️ ${booking.restaurantPlace}`,
      'Brindis, platillos deliciosos y postre juntos'
    );

    drawItineraryCard(
      'Dress',
      '#682832',
      '#F7EAE4',
      '#F1B5B8',
      '#682832',
      'Requisitos & Código de Vestimenta',
      'Ganas de divertirse ✨',
      '👗 Código de vestimenta: Ropa elegante para la cena'
    );
  }

  // 9. Special Wish / Desire Box
  const wishH = 92;
  drawRoundedRect(ctx, innerX, curY + 4, innerW, wishH, 20);
  ctx.fillStyle = '#FAF5EC';
  ctx.fill();
  ctx.setLineDash([6, 5]);
  ctx.strokeStyle = 'rgba(104, 40, 50, 0.45)';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.textAlign = 'left';
  ctx.fillStyle = '#682832';
  ctx.font = 'bold 12px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(
    '✨ TU DESEO O ALGO ESPECIAL PARA TI:',
    innerX + 22,
    curY + 32
  );

  const wishNote = booking.loveNote.trim()
    ? `"${booking.loveNote.trim()}"`
    : '"Disfrutar mucho nuestro día juntos ♥"';

  ctx.fillStyle = '#2E1A1E';
  ctx.font = 'italic 16px Georgia, "Playfair Display", serif';
  ctx.fillText(wishNote.slice(0, 68), innerX + 22, curY + 64);

  // Footer inside Ticket
  ctx.textAlign = 'center';
  ctx.fillStyle = '#682832';
  ctx.font = 'bold 12px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(
    'A&G • HECHO CON TODO MI AMOR PARA CONSENTIRTE • 10 DE DICIEMBRE',
    W / 2,
    cardY + cardH - 22
  );

  const dataUrl = canvas.toDataURL('image/png');
  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob((b) => resolve(b), 'image/png', 0.95)
  );

  return { blob, dataUrl };
}

/**
 * Triggers automatic download of the Ticket PNG image directly to the user's device (mobile or desktop).
 */
export async function downloadTicketImageToDevice(
  booking: Dec10BookingCache,
  existingBlob?: Blob | null,
  existingDataUrl?: string
): Promise<string> {
  if (typeof document === 'undefined') return '';

  let blob = existingBlob;
  let dataUrl = existingDataUrl || '';

  if (!blob && !dataUrl) {
    const generated = await generateTicketImageBlob(booking);
    blob = generated.blob;
    dataUrl = generated.dataUrl;
  }

  const fileName = `Ticket_Cumpleanos_${getTicketFolio(booking)}.png`;

  try {
    // Prefer ObjectURL from Blob for reliable mobile & desktop browser downloads
    const downloadUrl = blob ? URL.createObjectURL(blob) : dataUrl;
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.download = fileName;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    if (blob && downloadUrl.startsWith('blob:')) {
      setTimeout(() => URL.revokeObjectURL(downloadUrl), 5000);
    }
  } catch {
    // Fallback
  }

  return dataUrl;
}

export async function sendBookingEmails(
  booking: Dec10BookingCache,
  preGeneratedBlob?: Blob | null,
  preGeneratedDataUrl?: string
): Promise<{ ok: boolean; message: string; ticketDataUrl?: string }> {
  const primary = PRIMARY_RECIPIENT_EMAIL.trim();
  const secondary = (
    booking.secondaryEmail || DEFAULT_SECONDARY_RECIPIENT_EMAIL
  ).trim();

  const isConsentida = booking.packageType === 'consentida';
  const folio = getTicketFolio(booking);

  // Clean, personal subject line without spam trigger symbols so Gmail routes to Primary Inbox
  const subject = isConsentida
    ? `Confirmacion de cita 10 de Diciembre - Paquete Consentida (${folio})`
    : `Confirmacion de cita 10 de Diciembre - Velada en ${booking.restaurantPlace} (${folio})`;

  let ticketBlob = preGeneratedBlob;
  let ticketDataUrl = preGeneratedDataUrl;

  if (!ticketBlob) {
    const generated = await generateTicketImageBlob(booking);
    ticketBlob = generated.blob;
    ticketDataUrl = generated.dataUrl;
  }

  // Clean, conversational fields using _template = 'table' (least spammy template in FormSubmit)
  const fields: Record<string, string> = {
    _subject: subject,
    _template: 'table',
    _captcha: 'false',
    _replyto: primary,
    Folio_del_Ticket: folio,
    Ocasion: 'Feliz Cumpleanos - 10 de Diciembre (A&G)',
    Experiencia_Elegida: isConsentida
      ? 'Paquete Consentida (Viernes 11, Sabado 12 y Domingo 13)'
      : 'Paquete Velada Romantica (Domingo 13 a las 3:00 PM)',
  };

  if (
    secondary &&
    secondary.includes('@') &&
    secondary.toLowerCase() !== primary.toLowerCase()
  ) {
    fields._cc = secondary;
  }

  if (isConsentida) {
    fields.Viernes_11_Spa = `${booking.spaTreatment} a las ${booking.friday11Time}`;
    fields.Sabado_12_Manicure = `Cita de Manicure a las ${booking.saturday12ManicureTime}`;
    fields.Domingo_13_Tarde_Relajante =
      'Tarde relajante: Jacuzzi, velas y muchos besos';
    fields.Requisitos = 'Ganas de relajarse';
    fields.Codigo_de_Vestimenta = 'Ropa sexy y comoda';
  } else {
    fields.Fecha_y_Hora_Velada = 'Domingo 13 a las 3:00 de la tarde';
    fields.Restaurante_Elegido = booking.restaurantPlace;
    fields.Requisitos = 'Ganas de divertirse';
    fields.Codigo_de_Vestimenta = 'Ropa elegante para la cena';
  }

  fields.Deseo_o_Algo_Especial =
    booking.loveNote.trim() || 'Disfrutar mucho nuestro dia juntos';

  const postTicketToRecipient = async (
    recipientEmail: string
  ): Promise<boolean> => {
    try {
      const formData = new FormData();
      Object.entries(fields).forEach(([k, v]) => formData.append(k, v));

      if (ticketBlob) {
        formData.append(
          'attachment',
          ticketBlob,
          `Ticket_Cumpleanos_${folio}.png`
        );
      }

      const res = await fetch(`https://formsubmit.co/ajax/${recipientEmail}`, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        referrerPolicy: 'origin',
        body: formData,
      });

      if (res.ok) return true;
    } catch {
      // Fallback without binary attachment if needed
    }

    try {
      const resJson = await fetch(
        `https://formsubmit.co/ajax/${recipientEmail}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(fields),
        }
      );
      return resJson.ok;
    } catch {
      return false;
    }
  };

  const sentPrimary = await postTicketToRecipient(primary);

  if (
    secondary &&
    secondary.includes('@') &&
    secondary.toLowerCase() !== primary.toLowerCase()
  ) {
    postTicketToRecipient(secondary).catch(() => {});
  }

  return {
    ok: sentPrimary,
    ticketDataUrl,
    message: sentPrimary
      ? '¡Tu Ticket de Cumpleaños se descargó en tu dispositivo y fue confirmado!'
      : '¡Tu Ticket de Cumpleaños se descargó en tu dispositivo!',
  };
}
