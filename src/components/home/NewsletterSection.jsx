import { motion } from "framer-motion";
import { CheckCircle2, Mail, Send } from "lucide-react";
import { useState } from "react";
import { Button } from "../common/Button";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);

    if (!isValid) {
      setError("Please enter a valid email address.");
      return;
    }

    setError("");
    setSubscribed(true);
    setEmail("");
  };

  return (
    <section id="newsletter" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-cream via-cream-soft to-white border border-cream-muted px-6 py-12 sm:px-12 sm:py-14"
        >
          <div className="max-w-2xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-cream-muted text-xs font-semibold uppercase tracking-[0.14em] text-royal mb-4">
              <Mail className="h-3.5 w-3.5 text-orange" />
              Newsletter Subscription
            </span>

            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-royal leading-tight">
              Fresh Arrivals, Desk Tips &amp; Seasonal Offers
            </h2>

            <p className="mt-3 text-sm sm:text-base text-ink-muted leading-relaxed">
              Join the Krishna Stationery community to hear first about new
              notebook drops, Back to School bundles, and creative journaling
              inspiration.
            </p>

            {subscribed ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-7 inline-flex items-center gap-2.5 px-5 py-3.5 rounded-2xl bg-green text-white text-sm font-semibold shadow-sm"
                role="status"
              >
                <CheckCircle2 className="h-5 w-5 shrink-0" />
                <span>
                  Thank you for subscribing! (Demo preview—no real emails are
                  sent yet.)
                </span>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="mt-7 max-w-lg mx-auto"
              >
                <div className="flex flex-col sm:flex-row gap-3">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError("");
                    }}
                    placeholder="Enter your email address"
                    className="flex-1 h-12 px-5 rounded-full bg-white border border-line text-sm text-ink placeholder:text-ink-muted/70 focus:outline-none focus:border-royal focus:ring-2 focus:ring-royal/15 transition-all"
                  />
                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    className="h-12 shrink-0"
                  >
                    Subscribe
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
                {error && (
                  <p
                    className="mt-2.5 text-xs font-semibold text-red-700"
                    role="alert"
                  >
                    {error}
                  </p>
                )}
                <p className="mt-3 text-[11px] text-ink-muted">
                  Zero spam. Unsubscribe anytime. Frontend validation preview
                  only.
                </p>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
