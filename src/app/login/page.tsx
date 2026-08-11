import type { Metadata } from 'next';
import LoginClient from '@/components/admin/LoginClient';

export const metadata: Metadata = {
  title: 'Staff Login Portal | Mahesh Realty Verse',
  description: 'Authorized Staff Access Portal.',
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function LoginPage() {
  return <LoginClient />;
}
