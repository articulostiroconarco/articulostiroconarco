import { getConfigValue, upsertConfigValue } from '@/repositories/config-repository';
import type { HomeIntroConfig, WhatsAppConfig } from '@/types/domain';

export const DEFAULT_WHATSAPP_PHONE = '34600000000';
export const DEFAULT_WHATSAPP_MSG =
  'Hola Damià, he visto tu web y me gustaría informarme sobre las clases de tiro con arco en Mallorca.';
export const DEFAULT_WHATSAPP_TOOLTIP = '¿Dudas sobre clases en Mallorca?';
export const DEFAULT_NOTIF_EMAIL = 'damiajr@hotmail.com';

export function normalizeSpanishE164Phone(rawPhone: string): string {
  let clean = (rawPhone || '').replace(/\D/g, '');
  if (!clean) {
    clean = DEFAULT_WHATSAPP_PHONE;
  }
  if (clean.length === 9 && ['6', '7', '8', '9'].includes(clean[0])) {
    clean = `34${clean}`;
  }
  return clean;
}

export async function getWhatsAppConfig(): Promise<WhatsAppConfig> {
  const [rawPhone, message, rawTooltip] = await Promise.all([
    getConfigValue('whatsapp_telefono', DEFAULT_WHATSAPP_PHONE),
    getConfigValue('whatsapp_mensaje', DEFAULT_WHATSAPP_MSG),
    getConfigValue('whatsapp_tooltip', DEFAULT_WHATSAPP_TOOLTIP),
  ]);

  let tooltip = rawTooltip.replace(/\s*¡?Escríbeme!?\s*$/iu, '').trim();
  if (!tooltip) {
    tooltip = DEFAULT_WHATSAPP_TOOLTIP;
  }

  const cleanPhone = normalizeSpanishE164Phone(rawPhone);
  const encodedMessage = encodeURIComponent(message);
  const url = `https://wa.me/${cleanPhone}${encodedMessage ? `?text=${encodedMessage}` : ''}`;

  return {
    rawPhone,
    cleanPhone,
    message,
    encodedMessage,
    tooltip,
    url,
  };
}

export async function getNotificationEmail(): Promise<string> {
  const fallback = process.env.ADMIN_NOTIFICATION_EMAIL || DEFAULT_NOTIF_EMAIL;
  return getConfigValue('notificacion_email', fallback);
}

export async function updateWhatsAppAndNotificationConfig(input: {
  phone: string;
  message: string;
  notificationEmail?: string;
  tooltip: string;
}): Promise<boolean> {
  const phone = input.phone.trim() || DEFAULT_WHATSAPP_PHONE;
  const message = input.message.trim() || DEFAULT_WHATSAPP_MSG;
  const tooltip =
    input.tooltip.replace(/\s*¡?Escríbeme!?\s*$/iu, '').trim() || DEFAULT_WHATSAPP_TOOLTIP;
  const notificationEmail = (input.notificationEmail || '').trim();

  const [okPhone, okMsg, okTooltip] = await Promise.all([
    upsertConfigValue(
      'whatsapp_telefono',
      phone,
      'Número de WhatsApp oficial con prefijo para el botón flotante'
    ),
    upsertConfigValue(
      'whatsapp_mensaje',
      message,
      'Mensaje inicial por defecto al abrir WhatsApp'
    ),
    upsertConfigValue(
      'whatsapp_tooltip',
      tooltip,
      'Texto base del globo emergente flotante sobre el botón de WhatsApp'
    ),
  ]);

  if (notificationEmail !== '') {
    await upsertConfigValue(
      'notificacion_email',
      notificationEmail,
      'Correo donde se reciben las alertas de nuevas consultas'
    );
  }

  return okPhone && okMsg && okTooltip;
}

export async function getHomeIntroConfig(): Promise<HomeIntroConfig> {
  const [rawEnabled, title, text] = await Promise.all([
    getConfigValue('home_intro_activo', 'true'),
    getConfigValue('home_intro_titulo', ''),
    getConfigValue('home_intro_texto', ''),
  ]);

  return {
    enabled: rawEnabled !== 'false',
    title: title.trim(),
    text: text.trim(),
  };
}

export async function updateHomeIntroConfig(input: {
  enabled: boolean;
  title: string;
  text: string;
}): Promise<boolean> {
  const enabledStr = input.enabled ? 'true' : 'false';
  const title = input.title.trim().slice(0, 180);
  const text = input.text.trim().slice(0, 4000);

  const [okEnabled, okTitle, okText] = await Promise.all([
    upsertConfigValue(
      'home_intro_activo',
      enabledStr,
      'Visibilidad del bloque de introducción en la página principal antes del portfolio'
    ),
    upsertConfigValue(
      'home_intro_titulo',
      title,
      'Título opcional del bloque de introducción en la página principal'
    ),
    upsertConfigValue(
      'home_intro_texto',
      text,
      'Texto de introducción mostrado en la página principal antes del portfolio'
    ),
  ]);

  return okEnabled && okTitle && okText;
}
