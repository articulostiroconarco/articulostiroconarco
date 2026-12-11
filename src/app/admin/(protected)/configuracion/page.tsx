import type { Metadata } from 'next';
import { ConfigAdminClient } from '@/components/admin/ConfigAdminClient';
import { generateCsrfToken } from '@/lib/security/csrf';
import {
  getHomeIntroConfig,
  getNotificationEmail,
  getWhatsAppConfig,
} from '@/services/config-service';

export const metadata: Metadata = {
  title: 'Configuración Web — Panel Técnico',
  robots: { index: false, follow: false },
};

export default async function AdminConfigurationPage() {
  const [whatsapp, notifEmail, homeIntro] = await Promise.all([
    getWhatsAppConfig(),
    getNotificationEmail(),
    getHomeIntroConfig(),
  ]);

  return (
    <ConfigAdminClient
      whatsapp={whatsapp}
      notifEmail={notifEmail}
      homeIntro={homeIntro}
      csrfToken={generateCsrfToken()}
    />
  );
}
