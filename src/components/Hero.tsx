import { TextQuoteLink } from './TextQuoteLink';
import { trackEvent } from '../lib/analytics';

export function Hero() {
  return (
    <section id="hero" className="relative min-h-screen md:min-h-screen sm:min-h-auto flex items-center justify-center overflow-hidden bg-black">

      {/* Ambient glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 right-20 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-green-500/10 rounded-full blur-3xl" />
      </div>

      {/* Content */}
      <div
        style={{ paddingTop: 'calc(6rem + var(--banner-h, 0px))' }}
        className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center pb-12"
      >

        {/* Logo Image */}
        <div className="flex justify-center mb-6 sm:mb-8">
          <img
            src="/images/emow-logo.jpg"
            alt="E-MOW Lawncare"
            className="w-48 sm:w-72 md:w-96 h-auto drop-shadow-2xl hover:scale-105 transition-transform duration-300"
          />
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-6xl font-black text-white tracking-tight mb-4 sm:mb-6">
          A quieter way to mow.
        </h1>

        <p className="text-base sm:text-lg md:text-xl text-gray-300 mb-6 sm:mb-10 max-w-2xl mx-auto leading-relaxed">
          Local father/son electric mowing in Ankeny, Urbandale, and the small Central Iowa
          neighborhoods nearby. No contract, no phone call, free quote usually the same day.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-4 w-full sm:w-auto">
          <TextQuoteLink placement="hero" className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-green-600 hover:bg-green-700 text-white text-base sm:text-lg font-semibold rounded-sm transition-all hover:shadow-2xl hover:shadow-green-500/40 hover:scale-105 text-center active:scale-95">
            Text Your Address
          </TextQuoteLink>
          <a
            href="#quote-form"
            onClick={() => trackEvent('click_use_form', { placement: 'hero' })}
            className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-transparent border-2 border-gray-500 text-gray-300 hover:border-gray-300 hover:text-white text-base sm:text-lg font-semibold rounded-sm transition-all text-center active:scale-95"
          >
            Use the Form
          </a>
        </div>

        <p className="text-sm text-gray-500">
          Free quote, no commitment. We'll text you back today.
        </p>

      </div>
    </section>
  );
}
