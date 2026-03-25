import React, { useState, useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Send, Loader2, QrCode, ShieldCheck } from 'lucide-react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

import { db } from '@/lib/firebase';
import { translateToEnglish } from '@/lib/translate';
import { languages, translations, Language, LanguageOption } from '@/lib/translations';
import { InteractiveStarRating } from '@/components/ui/interactive-star-rating';
import { BehaviorSelector } from '@/components/ui/behavior-selector';
import Success from '@/pages/Success';

// ─── Device ID helpers ────────────────────────────────────────────────────────

function getOrCreateDeviceId(): string {
  let deviceId = localStorage.getItem('deviceId');
  if (!deviceId) {
    // Generate a unique ID using timestamp + random string
    deviceId = `${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
    localStorage.setItem('deviceId', deviceId);
  }
  return deviceId;
}

function hasDeviceSubmitted(): boolean {
  return localStorage.getItem('hasSubmitted') === 'true';
}

function markDeviceAsSubmitted(): void {
  localStorage.setItem('hasSubmitted', 'true');
}

// ─── Form schema — feedback is now optional ───────────────────────────────────

const behaviorEnum = z.enum(["Excellent", "Good", "Average", "Poor"]);

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email").optional().or(z.literal('')),
  feedback: z.string().optional(),          // ← optional
  starRating: z.number().min(1, "Please provide a rating").max(5),
  employeeBehavior: behaviorEnum,
});

type FormValues = z.infer<typeof formSchema>;

// ─── Component ────────────────────────────────────────────────────────────────

export default function Home() {
  const [language, setLanguage] = useState<Language>('en');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isPending, setIsPending] = useState(false);
  const [qrUrl, setQrUrl] = useState('');

  // Check on mount whether this device already submitted
  const [alreadySubmitted, setAlreadySubmitted] = useState(false);

  const t = translations[language];

  useEffect(() => {
    // Check device submission status on load
    if (hasDeviceSubmitted()) {
      setAlreadySubmitted(true);
    }

    // Generate QR code URL from the current page URL
    const currentUrl = window.location.origin + import.meta.env.BASE_URL;
    setQrUrl(
      `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(currentUrl)}&bgcolor=ffffff&color=1e1b4b&margin=2`
    );
  }, []);

  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      feedback: '',
      starRating: 0,
      employeeBehavior: undefined,
    },
  });

  const onSubmit = async (data: FormValues) => {
    // Double-check device restriction before submitting
    if (hasDeviceSubmitted()) {
      setAlreadySubmitted(true);
      return;
    }

    setIsPending(true);
    try {
      const selectedLang = languages.find((l) => l.code === language) as LanguageOption;
      const deviceId = getOrCreateDeviceId();

      const originalFeedback = data.feedback?.trim() ?? '';

      // Translate only if there is text; otherwise store empty strings
      const feedbackEnglish = originalFeedback
        ? await translateToEnglish(originalFeedback, language)
        : '';

      // Save to Firestore "feedbacks" collection
      await addDoc(collection(db, "feedbacks"), {
        name: data.name,
        email: data.email || null,
        rating: data.starRating,
        behavior: data.employeeBehavior,
        feedback_original: originalFeedback,
        feedback_english: feedbackEnglish,
        language: selectedLang.label,
        original_language: language,
        deviceId,                         // ← stored in Firestore for audit
        created_at: serverTimestamp(),
      });

      // Mark this device as having submitted
      markDeviceAsSubmitted();

      setIsSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      console.error("Submission failed:", err);
      alert("Something went wrong. Please check your Firebase configuration and try again.");
    } finally {
      setIsPending(false);
    }
  };

  const handleReset = () => {
    reset();
    setIsSubmitted(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.08 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-slate-900 to-indigo-950 flex flex-col pt-6 pb-20 px-4 sm:px-6 relative overflow-hidden font-sans">
      {/* Abstract Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-600/10 blur-[100px] mix-blend-screen" />
        <div className="absolute bottom-[-10%] right-[-20%] w-[60%] h-[60%] rounded-full bg-blue-500/10 blur-[120px] mix-blend-screen" />
      </div>

      <div className="max-w-2xl mx-auto w-full relative z-10">

        {/* Header & Language Selector */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <QrCode className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl tracking-wide text-white">FeedbackHub</span>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-md rounded-full p-1 flex items-center shadow-lg border border-slate-700/50 hover:bg-slate-800 transition-colors">
            <div className="pl-3 pr-2">
              <Globe className="w-4 h-4 text-indigo-400" />
            </div>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as Language)}
              className="bg-transparent text-slate-200 text-sm font-medium focus:outline-none pr-4 py-1.5 appearance-none cursor-pointer [&>option]:text-slate-900"
            >
              {languages.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.nativeName} ({l.label})
                </option>
              ))}
            </select>
          </div>
        </motion.div>

        <AnimatePresence mode="wait">

          {/* ── Already submitted banner ── */}
          {alreadySubmitted && !isSubmitted ? (
            <motion.div
              key="blocked"
              initial={{ opacity: 0, scale: 0.97, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ type: "spring", damping: 28, stiffness: 250 }}
              className="bg-white rounded-[2rem] p-8 sm:p-12 shadow-2xl shadow-black/40 border border-slate-100 flex flex-col items-center text-center relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-indigo-600 to-blue-500 rounded-t-[2rem]" />

              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 15 }}
                className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center mb-6"
              >
                <ShieldCheck className="w-10 h-10 text-indigo-600" />
              </motion.div>

              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
                Response Already Recorded
              </h2>
              <p className="text-slate-500 text-base max-w-sm">
                You have already submitted feedback from this device. Thank you for your response!
              </p>
            </motion.div>

          ) : isSubmitted ? (
            /* ── Success screen ── */
            <Success key="success" language={language} onReset={handleReset} />

          ) : (
            /* ── Main form ── */
            <motion.div
              key="form"
              initial={{ opacity: 0, scale: 0.98, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: -20 }}
              transition={{ type: "spring", damping: 28, stiffness: 250 }}
              className="bg-white rounded-[2rem] p-6 sm:p-10 shadow-2xl shadow-black/40 border border-slate-100 relative"
            >
              {/* Top Accent Line */}
              <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-indigo-600 to-blue-500 rounded-t-[2rem]" />

              <div className="text-center mb-10 mt-2">
                <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-3 tracking-tight">
                  {t.title}
                </h1>
                <p className="text-slate-500 text-base sm:text-lg">{t.subtitle}</p>
              </div>

              <motion.form
                variants={containerVariants}
                initial="hidden"
                animate="show"
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-7"
              >
                {/* Name + Email Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <motion.div variants={itemVariants} className="space-y-2">
                    <label className="block text-sm font-semibold text-slate-700">
                      {t.nameLabel} <span className="text-red-500">*</span>
                    </label>
                    <input
                      {...register("name")}
                      placeholder={t.namePlaceholder}
                      className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all duration-200"
                    />
                    {errors.name && (
                      <p className="text-red-500 text-sm font-medium mt-1">{errors.name.message}</p>
                    )}
                  </motion.div>

                  <motion.div variants={itemVariants} className="space-y-2">
                    <label className="block text-sm font-semibold text-slate-700">
                      {t.emailLabel}
                    </label>
                    <input
                      {...register("email")}
                      type="email"
                      placeholder={t.emailPlaceholder}
                      className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all duration-200"
                    />
                    {errors.email && (
                      <p className="text-red-500 text-sm font-medium mt-1">{errors.email.message}</p>
                    )}
                  </motion.div>
                </div>

                {/* Star Rating */}
                <motion.div variants={itemVariants} className="space-y-3 pt-2">
                  <label className="block text-sm font-semibold text-slate-700 text-center">
                    {t.ratingLabel} <span className="text-red-500">*</span>
                  </label>
                  <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 flex flex-col items-center justify-center">
                    <Controller
                      name="starRating"
                      control={control}
                      render={({ field }) => (
                        <InteractiveStarRating value={field.value} onChange={field.onChange} />
                      )}
                    />
                    {errors.starRating && (
                      <p className="text-red-500 text-sm font-medium mt-3">{errors.starRating.message}</p>
                    )}
                  </div>
                </motion.div>

                {/* Employee Behavior */}
                <motion.div variants={itemVariants} className="space-y-3 pt-2">
                  <label className="block text-sm font-semibold text-slate-700 text-center">
                    {t.behaviorLabel} <span className="text-red-500">*</span>
                  </label>
                  <Controller
                    name="employeeBehavior"
                    control={control}
                    render={({ field }) => (
                      <BehaviorSelector
                        value={field.value}
                        onChange={field.onChange}
                        labels={t.behaviorOptions}
                      />
                    )}
                  />
                  {errors.employeeBehavior && (
                    <p className="text-red-500 text-sm font-medium text-center mt-2">Please select an option</p>
                  )}
                </motion.div>

                {/* Feedback Textarea — optional */}
                <motion.div variants={itemVariants} className="space-y-2 pt-2">
                  <label className="block text-sm font-semibold text-slate-700">
                    {t.feedbackLabel}
                    <span className="ml-2 text-xs font-normal text-slate-400">(optional)</span>
                  </label>
                  <textarea
                    {...register("feedback")}
                    placeholder={t.feedbackPlaceholder}
                    rows={4}
                    className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all duration-200 resize-none"
                  />
                </motion.div>

                {/* Submit Button */}
                <motion.div variants={itemVariants} className="pt-6">
                  <button
                    type="submit"
                    disabled={isPending}
                    className="w-full relative group overflow-hidden px-6 py-4 rounded-xl font-bold text-lg text-white shadow-xl shadow-indigo-600/30 transition-all duration-300 hover:shadow-indigo-600/40 active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed disabled:active:scale-100"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-blue-600 transition-transform duration-300 group-hover:scale-[1.03]" />
                    <div className="relative flex items-center justify-center gap-2">
                      {isPending ? (
                        <>
                          <Loader2 className="w-6 h-6 animate-spin" />
                          <span>{t.submitting}</span>
                        </>
                      ) : (
                        <>
                          <span>{t.submitBtn}</span>
                          <Send className="w-5 h-5 ml-1 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                        </>
                      )}
                    </div>
                  </button>
                </motion.div>
              </motion.form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* QR Code Section */}
        {!isSubmitted && !alreadySubmitted && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="mt-12 flex flex-col items-center justify-center text-center"
          >
            <div className="bg-slate-800/40 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-5 shadow-xl flex flex-col items-center gap-3">
              <span className="text-slate-300 text-sm font-medium uppercase tracking-wider">{t.scanTitle}</span>
              <div className="p-2 bg-white rounded-xl shadow-inner">
                {qrUrl ? (
                  <img src={qrUrl} alt="QR Code" className="w-32 h-32 object-contain" />
                ) : (
                  <div className="w-32 h-32 bg-slate-100 rounded-lg animate-pulse" />
                )}
              </div>
            </div>
          </motion.div>
        )}

      </div>
    </div>
  );
}
