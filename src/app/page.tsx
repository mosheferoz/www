import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <div className="container mx-auto px-6 py-12">
        {/* Header */}
        <header className="text-center mb-20 slide-up">
          <div className="flex items-center justify-center gap-8 mb-12">
            <Image
              src="/evently_logo.jpg"
              alt="Evently Logo"
              width={120}
              height={120}
              className="rounded-3xl shadow-2xl"
              priority
            />
            <div className="text-right">
              <h1 className="text-display text-gray-900 mb-3">Evently</h1>
              <p className="text-title-2 text-gray-600">אפליקציית הניהול המתקדמת</p>
            </div>
          </div>
          <div className="max-w-5xl mx-auto">
            <h2 className="text-large-title text-gray-800 mb-8">
              ברוכים הבאים לאפליקציית Evently
            </h2>
            <p className="text-title-2 text-gray-600 leading-relaxed mb-12 max-w-3xl mx-auto">
              איזור זה נועד לעזור לכם בפתרון בעיות ושאלות באפליקציית Evently
            </p>
            
            <div className="inline-flex items-center gap-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-full px-8 py-4 mb-16 border border-green-100">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-system-green text-headline font-semibold">מענה יעיל ומהיר</span>
            </div>
          </div>
        </header>

        {/* Action Buttons */}
        <section className="text-center mb-24">
          <div className="flex gap-8 justify-center items-center flex-col sm:flex-row max-w-2xl mx-auto">
            <Link
              href="/support"
              className="apple-button-primary flex items-center gap-4 text-headline px-12 py-5 w-full sm:w-auto justify-center"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-3.582 8-8 8a8.955 8.955 0 01-2.927-.484l-5.411 1.342a1 1 0 01-1.265-1.265l1.342-5.411A8.955 8.955 0 014 12a8 8 0 118 8z" />
              </svg>
              מרכז תמיכה
            </Link>
            <a
              className="inline-flex items-center gap-4 px-12 py-5 border-2 border-gray-200 rounded-2xl text-gray-700 font-semibold hover:bg-gray-50 hover:border-gray-300 hover:shadow-lg transition-all duration-300 ease-in-out w-full sm:w-auto justify-center glass-effect"
              href="mailto:info@evently.app"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span className="text-headline">צור קשר</span>
            </a>
          </div>
        </section>

        {/* Features Section */}
      
      </div>
    </div>
  );
}
