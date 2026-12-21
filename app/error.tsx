'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { AlertTriangle, ArrowRight, RotateCcw } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useI18n } from '@/lib/i18n/context';
import type { LanguageCode } from '@/lib/i18n/types';

interface ErrorCopy {
  badge: string;
  title: string;
  description: string;
  retry: string;
  homeCta: string;
}

const ERROR_COPY: Record<LanguageCode, ErrorCopy> = {
  en: {
    badge: 'Temporary Error',
    title: 'Something went wrong loading this page',
    description:
      'An unexpected error occurred while preparing this view. You can retry loading the page or return to the main profile viewer.',
    retry: 'Try Again',
    homeCta: 'Back to Home',
  },
  ar: {
    badge: 'خطأ مؤقت',
    title: 'حدث خطأ أثناء تحميل هذه الصفحة',
    description:
      'وقع خطأ غير متوقع أثناء تجهيز الصفحة. يمكنك إعادة المحاولة الآن أو العودة إلى عارض الملفات الرئيسي.',
    retry: 'إعادة المحاولة',
    homeCta: 'العودة للرئيسية',
  },
  fr: {
    badge: 'Erreur temporaire',
    title: 'Une erreur s’est produite lors du chargement',
    description:
      'Une erreur inattendue est survenue. Vous pouvez réessayer de charger la page ou revenir à l’accueil.',
    retry: 'Réessayer',
    homeCta: 'Retour à l’accueil',
  },
  es: {
    badge: 'Error temporal',
    title: 'Algo salió mal al cargar esta página',
    description:
      'Ocurrió un error inesperado al preparar esta vista. Puedes volver a intentarlo o regresar al visor principal.',
    retry: 'Reintentar',
    homeCta: 'Volver al Inicio',
  },
  de: {
    badge: 'Vorübergehender Fehler',
    title: 'Beim Laden dieser Seite ist ein Fehler aufgetreten',
    description:
      'Ein unerwarteter Fehler ist aufgetreten. Du kannst die Seite erneut laden oder zur Startseite zurückkehren.',
    retry: 'Erneut versuchen',
    homeCta: 'Zur Startseite',
  },
  ru: {
    badge: 'Временная ошибка',
    title: 'Произошла ошибка при загрузке страницы',
    description:
      'Возникла непредвиденная ошибка. Попробуйте обновить страницу или вернитесь на главную.',
    retry: 'Повторить',
    homeCta: 'На главную',
  },
  zh: {
    badge: '临时错误',
    title: '加载此页面时出现问题',
    description:
      '准备页面内容时发生意外错误。您可以点击重试或返回主页查看器。',
    retry: '重试',
    homeCta: '返回首页',
  },
  pt: {
    badge: 'Erro temporário',
    title: 'Algo deu errado ao carregar esta página',
    description:
      'Ocorreu um erro inesperado ao preparar esta página. Tente novamente ou volte para a página inicial.',
    retry: 'Tentar Novamente',
    homeCta: 'Voltar ao Início',
  },
  he: {
    badge: 'שגיאה זמנית',
    title: 'משהו השתבש בטעינת הדף',
    description:
      'אירעה שגיאה בלתי צפויה בעת טעינת הדף. ניתן לנסות שוב או לחזור לדף הבית.',
    retry: 'נסה שוב',
    homeCta: 'חזרה לדף הבית',
  },
  hi: {
    badge: 'अस्थायी त्रुटि',
    title: 'इस पृष्ठ को लोड करते समय समस्या आई',
    description:
      'इस पृष्ठ को तैयार करते समय एक अप्रत्याशित त्रुटि हुई। आप पुनः प्रयास कर सकते हैं या होमपेज पर लौट सकते हैं।',
    retry: 'पुनः प्रयास करें',
    homeCta: 'होम पर वापस जाएं',
  },
};

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { lang, localizeHref } = useI18n();
  const copy = ERROR_COPY[lang] || ERROR_COPY.en;

  useEffect(() => {
    // Log sanitized digest/message only in dev/diagnostics without exposing internals in UI
    if (error?.digest) {
      console.error('Page error digest:', error.digest);
    }
  }, [error]);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--surface-canvas)] text-[var(--ink-primary)]">
      <Navbar />

      <main className="flex-1 w-full flex flex-col">
        <section className="w-full hero-studio-backdrop hero-header-uniform border-b border-[var(--border-subtle)] flex-1 flex items-center">
          <div className="w-full max-w-3xl mx-auto px-4 sm:px-6 flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-xl bg-[var(--status-danger-bg)] border border-[var(--status-danger-border)] text-[var(--status-danger)] flex items-center justify-center mb-4">
              <AlertTriangle className="w-5 h-5" />
            </div>

            <span className="inline-flex items-center px-3 py-1 rounded-full bg-[var(--surface-elevated)] border border-[var(--border-subtle)] text-xs font-mono font-bold text-[var(--ink-secondary)] shadow-xs mb-3">
              {copy.badge}
            </span>

            <h1 className="text-[length:var(--h1-size)] font-bold text-[var(--ink-primary)] tracking-tight leading-[1.2]">
              {copy.title}
            </h1>

            <p className="text-sm sm:text-base text-[var(--ink-secondary)] mt-3 leading-relaxed max-w-xl">
              {copy.description}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => reset()}
                className="min-h-[44px] px-5 rounded-xl bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-[var(--accent-contrast)] font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-2 transition-colors shadow-xs cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{copy.retry}</span>
              </button>

              <Link
                href={localizeHref('/')}
                className="min-h-[44px] px-5 rounded-xl bg-[var(--surface-elevated)] hover:bg-[var(--pastel-blue)] border border-[var(--border-strong)] hover:border-[var(--accent-cyan)] text-[var(--ink-primary)] font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-2 transition-colors shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
              >
                <span>{copy.homeCta}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}