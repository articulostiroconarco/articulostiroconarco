import type { Metadata } from 'next';
import { CategoriesAdminClient } from '@/components/admin/CategoriesAdminClient';
import { generateCsrfToken } from '@/lib/security/csrf';
import { getAllCategoriesFromDb } from '@/repositories/category-repository';

export const metadata: Metadata = {
  title: 'Gestión de Categorías — Panel de Control',
  robots: { index: false, follow: false },
};

export default async function AdminCategoriesPage({
  searchParams,
}: {
  searchParams: Promise<{ nueva?: string }>;
}) {
  const [categories, params] = await Promise.all([
    getAllCategoriesFromDb(),
    searchParams,
  ]);
  return (
    <CategoriesAdminClient
      categories={categories}
      csrfToken={generateCsrfToken()}
      initialOpenNew={params.nueva === '1'}
    />
  );
}
