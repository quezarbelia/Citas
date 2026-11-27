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

export function formatBookingTicketText(booking: Dec10BookingCache): string {
  const isConsentida = booking.packageType === 'consentida';
  const folio = getTicketFolio(booking);
  const title = isConsentida
    ? '✨ PAQUETE CONSENTIDA (Fin de Semana de Spa, Manicure & Tarde Relajante)'
    : '🍷 PAQUETE VELADA ROMÁNTICA';

  const lines = [
    '╔══════════════════════════════════════════════╗',
    '   🎟️ TICKET OFICIAL DE CUMPLEAÑOS • 10 DIC   ',
    '                 A & G • CITA                 ',
    '╚══════════════════════════════════════════════╝',
    `Folio del Ticket: #${folio}`,
    `Ocasión: ¡Feliz Cumpleaños! (10 de Diciembre)`,
    `Experiencia Elegida: ${title}`,
    '------------------------------------------------',
  ];

  if (isConsentida) {
    lines.push(
      '🌸 DÍA 1 • VIERNES 11 (Spa & Cuidado):',
      `   • Tratamiento: ${booking.spaTreatment}`,
      `   • Horario reservado: Viernes 11 a las ${booking.friday11Time}`,
      '',
      '💅 DÍA 2 • SÁBADO 12 (Manicure):',
      `   • Servicio: Manicure Especial`,
      `   • Horario reservado: Sábado 12 a las ${booking.saturday12ManicureTime}`,
      '',
      '🕯️ DÍA 3 • DOMINGO 13 (Sorpresa Especial):',
      `   • Plan: "Tarde relajante"`,
      `   • Incluye: Jacuzzi, velas y muchos besos ❤️`
    );
  } else {
    lines.push(
      '🗓️ FECHA Y HORA DE LA VELADA:',
      `   • Domingo 13 a las 3:00 de la tarde`,
      '',
      '🍽️ RESTAURANTE ELEGIDO PARA IR A COMER:',
      `   • Lugar: ${booking.restaurantPlace}`
    );
  }

  lines.push('------------------------------------------------');
  lines.push(
    '🌠 DESEO O ALGO ESPECIAL PARA TI:',
    `   "${
      booking.loveNote.trim()
        ? booking.loveNote.trim()
        : 'Que pasemos un cumpleaños inolvidable juntos ❤️'
    }"`
  );
  lines.push(
    '------------------------------------------------',
    `Emitido el: ${new Date().toLocaleString('es-MX')}`,
    '¡Preparado con todo mi amor para consentirte!'
  );

  return lines.join('\n');
}

export async function sendBookingEmails(
  booking: Dec10BookingCache
): Promise<{ ok: boolean; message: string }> {
  const primary = PRIMARY_RECIPIENT_EMAIL.trim();
  const secondary = (
    booking.secondaryEmail || DEFAULT_SECONDARY_RECIPIENT_EMAIL
  ).trim();

  const isConsentida = booking.packageType === 'consentida';
  const folio = getTicketFolio(booking);
  const subject = isConsentida
    ? `🎟️ Ticket #${folio} • Feliz Cumpleaños: Paquete Consentida (${booking.spaTreatment})`
    : `🎟️ Ticket #${folio} • Feliz Cumpleaños: Velada en ${booking.restaurantPlace} (Dom 3:00 PM)`;

  const ticketText = formatBookingTicketText(booking);

  const payload: Record<string, string> = {
    _subject: subject,
    _template: 'box',
    _captcha: 'false',
    '🎟️ FOLIO_TICKET': `#${folio}`,
    '🎂 OCASIÓN': 'Feliz Cumpleaños • 10 de Diciembre (A&G)',
    '💝 PAQUETE_SELECCIONADO': isConsentida
      ? '✨ Paquete Consentida (Spa + Manicure + Tarde Relajante)'
      : '🍷 Paquete Velada Romántica',
  };

  if (
    secondary &&
    secondary.includes('@') &&
    secondary.toLowerCase() !== primary.toLowerCase()
  ) {
    payload._cc = secondary;
  }

  if (isConsentida) {
    payload['🌸 VIERNES_11_SPA'] = `${booking.spaTreatment} — Horario: ${booking.friday11Time}`;
    payload['💅 SÁBADO_12_MANICURE'] = `Cita de Manicure — Horario: ${booking.saturday12ManicureTime}`;
    payload['🕯️ DOMINGO_13_PLAN'] =
      '"Tarde relajante" — Jacuzzi, velas y muchos besos ❤️';
  } else {
    payload['🗓️ FECHA_Y_HORA_VELADA'] = 'Domingo 13 a las 3:00 de la tarde';
    payload['🍽️ LUGAR_PARA_COMER'] = booking.restaurantPlace;
  }

  payload['🌠 DESEO_O_ALGO_ESPECIAL'] =
    booking.loveNote.trim() || 'Sin nota adicional';
  payload['🎫 TICKET_COMPLETO'] = ticketText;

  try {
    // 1. Send JSON request to FormSubmit AJAX endpoint
    const response = await fetch(`https://formsubmit.co/ajax/${primary}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });

    // 2. If secondary email is configured, also trigger direct delivery
    if (
      secondary &&
      secondary.includes('@') &&
      secondary.toLowerCase() !== primary.toLowerCase()
    ) {
      fetch(`https://formsubmit.co/ajax/${secondary}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      }).catch(() => {});
    }

    if (response.ok) {
      return {
        ok: true,
        message: '¡Tu Ticket de Cumpleaños ha sido confirmado y enviado!',
      };
    }

    // Fallback with FormData if JSON was rejected
    const formData = new FormData();
    Object.entries(payload).forEach(([k, v]) => formData.append(k, v));
    const fallbackRes = await fetch(`https://formsubmit.co/ajax/${primary}`, {
      method: 'POST',
      body: formData,
    });

    return {
      ok: fallbackRes.ok,
      message: '¡Tu Ticket de Cumpleaños quedó guardado y confirmado!',
    };
  } catch {
    return {
      ok: false,
      message: '¡Tu Ticket de Cumpleaños quedó guardado en tu dispositivo!',
    };
  }
}
