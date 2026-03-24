import React, { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Send, Loader2, Sparkles } from 'lucide-react';
import { useSubmitFeedback } from '@workspace/api-client-react';

import { languages, translations, Language } from '@/lib/translations';
import { InteractiveStarRating } from '@/components/ui/interactive-star-rating';
import { BehaviorSelector } from '@/components/ui/behavior-selector';
import Success from '@/pages/Success';

// Match the Orval generated enum exactly
const behaviorEnum = z.enum(["Excellent", "Good", "Average", "Poor"]);

const formSchema = z.object({
  customerName: z.string().optional(),
  feedback: z.string().min(2, "Please write a bit more feedback"),
  starRating: z.number().min(1).max(5),
  employeeBehavior: behaviorEnum,
});

type FormValues = z.infer<typeof formSchema>;

export default function Home() {
  const [language, setLanguage] = useState<Language>('en');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const t = translations[language];

  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      customerName: '',
      feedback: '',
      starRating: 0,
      employeeBehavior: undefined
    }
  });

  const { mutate: submitFeedback, isPending } = useSubmitFeedback();

  const onSubmit = (data: FormValues) => {
    submitFeedback(
      {
        data: {
          ...data,
          language
        }
      },
      {
        onSuccess: () => {
          setIsSubmitted(true);
        },
        onError: (err) => {
          console.error("Submission failed", err);
          // Handled broadly, ideally would show a toast but we rely on a generic error handling if needed
        }
      }
    );
  };

  const handleReset = () => {
    reset();
    setIsSubmitted(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Staggering animation variants for form items
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-400 via-fuchsia-500 to-indigo-600 flex flex-col pt-8 pb-16 px-4 sm:px-6 relative overflow-hidden">
      {/* Decorative abstract shapes */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-white/10 blur-3xl mix-blend-overlay"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-orange-400/20 blur-3xl mix-blend-overlay"></div>
      </div>

      <div className="max-w-3xl mx-auto w-full relative z-10">
        {/* Header & Language Selector */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
          <div className="flex items-center gap-2 text-white">
            <Sparkles className="w-6 h-6 text-yellow-300" />
            <span className="font-display font-bold text-xl tracking-wide">FeedbackHub</span>
          </div>
          
          <div className="bg-white/20 backdrop-blur-md rounded-full p-1 flex items-center shadow-lg border border-white/20">
            <div className="pl-3 pr-2">
              <Globe className="w-4 h-4 text-white" />
            </div>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as Language)}
              className="bg-transparent text-white font-medium focus:outline-none pr-4 py-1.5 appearance-none cursor-pointer [&>option]:text-gray-900"
            >
              {languages.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.nativeName} ({l.label})
                </option>
              ))}
            </select>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {isSubmitted ? (
            <Success key="success" language={language} onReset={handleReset} />
          ) : (
            <motion.div
              key="form"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="bg-white/95 backdrop-blur-xl rounded-3xl p-6 sm:p-10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.3)] border border-white/50"
            >
              <div className="text-center mb-10">
                <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-gray-900 mb-3 tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600">
                  {t.title}
                </h1>
                <p className="text-gray-500 text-lg">{t.subtitle}</p>
              </div>

              <motion.form
                variants={containerVariants}
                initial="hidden"
                animate="show"
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-8"
              >
                {/* Name Field */}
                <motion.div variants={itemVariants} className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700">
                    {t.nameLabel}
                  </label>
                  <input
                    {...register("customerName")}
                    placeholder={t.namePlaceholder}
                    className="w-full px-5 py-4 rounded-xl bg-gray-50/50 border-2 border-gray-100 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all duration-200"
                  />
                </motion.div>

                {/* Star Rating Field */}
                <motion.div variants={itemVariants} className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700 text-center">
                    {t.ratingLabel} <span className="text-red-500">*</span>
                  </label>
                  <div className="bg-gray-50/50 rounded-2xl p-6 border-2 border-gray-100">
                    <Controller
                      name="starRating"
                      control={control}
                      render={({ field }) => (
                        <InteractiveStarRating
                          value={field.value}
                          onChange={field.onChange}
                        />
                      )}
                    />
                    {errors.starRating && (
                      <p className="text-red-500 text-sm text-center mt-2 font-medium">Please provide a rating</p>
                    )}
                  </div>
                </motion.div>

                {/* Employee Behavior Field */}
                <motion.div variants={itemVariants} className="space-y-3">
                  <label className="block text-sm font-semibold text-gray-700 text-center">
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
                    <p className="text-red-500 text-sm text-center font-medium mt-2">Please select an option</p>
                  )}
                </motion.div>

                {/* Feedback Textarea */}
                <motion.div variants={itemVariants} className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700">
                    {t.feedbackLabel} <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    {...register("feedback")}
                    placeholder={t.feedbackPlaceholder}
                    rows={4}
                    className="w-full px-5 py-4 rounded-xl bg-gray-50/50 border-2 border-gray-100 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all duration-200 resize-none"
                  />
                  {errors.feedback && (
                    <p className="text-red-500 text-sm font-medium">{errors.feedback.message}</p>
                  )}
                </motion.div>

                {/* Submit Button */}
                <motion.div variants={itemVariants} className="pt-4">
                  <button
                    type="submit"
                    disabled={isPending}
                    className="w-full relative group overflow-hidden px-6 py-4 rounded-xl font-bold text-lg text-white shadow-[0_8px_20px_-6px_rgba(225,29,72,0.5)] transition-all duration-300 hover:shadow-[0_12px_25px_-6px_rgba(225,29,72,0.6)] active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed disabled:active:scale-100"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-primary to-rose-500 transition-transform duration-300 group-hover:scale-[1.05]" />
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
      </div>
    </div>
  );
}
