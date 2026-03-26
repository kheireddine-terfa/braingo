'use client'
// src/components/contact/ContactForm.tsx
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Send, Loader2, CheckCircle } from 'lucide-react'
import type { ContactFormData } from '@/types'

const serviceOptions = [
  'Digital Solutions',
  'Software Solutions',
  'AI Solutions',
  'Data Solutions',
  'Other / Not Sure',
]

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>()

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true)
    setSubmitError(null)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        const payload = await response
          .json()
          .catch(() => ({ error: 'Could not send your message.' }))
        throw new Error(payload.error || 'Could not send your message.')
      }

      setIsSuccess(true)
      reset()
      setTimeout(() => setIsSuccess(false), 5000)
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : 'Something went wrong. Please try again.',
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  const inputClass =
    'w-full bg-surface-2 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-white/25 outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/20 transition-all duration-200 font-body'

  const labelClass =
    'block text-white/60 text-xs font-mono mb-2 uppercase tracking-wider'

  const errorClass = 'text-red-400 text-xs font-mono mt-1'

  return (
    <div className="bg-surface-1 border border-white/8 rounded-3xl p-8 md:p-10">
      <h3 className="font-display font-bold text-white text-2xl mb-2">
        Send us a message
      </h3>
      <p className="text-white/40 text-sm mb-8">
        Tell us about your project and we&apos;ll get back to you.
      </p>

      {isSuccess ? (
        <div className="flex flex-col items-center justify-center gap-4 py-12 text-center">
          <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center">
            <CheckCircle size={32} className="text-accent" />
          </div>
          <h4 className="font-display font-bold text-white text-xl">
            Message Sent!
          </h4>
          <p className="text-white/50 text-sm max-w-xs">
            Thanks for reaching out. We&apos;ll get back to you within 24 hours.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Name + Email */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Full Name *</label>
              <input
                {...register('name', { required: 'Name is required' })}
                placeholder="Yacine Brahimi"
                className={inputClass}
              />
              {errors.name && (
                <p className={errorClass}>{errors.name.message}</p>
              )}
            </div>
            <div>
              <label className={labelClass}>Email *</label>
              <input
                {...register('email', {
                  required: 'Email is required',
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: 'Invalid email address',
                  },
                })}
                placeholder="you@example.com"
                type="email"
                className={inputClass}
              />
              {errors.email && (
                <p className={errorClass}>{errors.email.message}</p>
              )}
            </div>
          </div>

          {/* Company + Service */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Company</label>
              <input
                {...register('company')}
                placeholder="Your company (optional)"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Service Interested In</label>
              <select
                {...register('service')}
                className={`${inputClass} appearance-none cursor-pointer`}
                defaultValue=""
              >
                <option value="" disabled className="bg-surface-2">
                  Select a service
                </option>
                {serviceOptions.map((opt) => (
                  <option key={opt} value={opt} className="bg-surface-2">
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Subject */}
          <div>
            <label className={labelClass}>Subject *</label>
            <input
              {...register('subject', { required: 'Subject is required' })}
              placeholder="What is your project about?"
              className={inputClass}
            />
            {errors.subject && (
              <p className={errorClass}>{errors.subject.message}</p>
            )}
          </div>

          {/* Message */}
          <div>
            <label className={labelClass}>Message *</label>
            <textarea
              {...register('message', {
                required: 'Message is required',
                minLength: {
                  value: 20,
                  message: 'Message must be at least 20 characters',
                },
              })}
              placeholder="Tell us more about your project, timeline, budget, and goals..."
              rows={5}
              className={`${inputClass} resize-none`}
            />
            {errors.message && (
              <p className={errorClass}>{errors.message.message}</p>
            )}
          </div>

          {/* Submit */}
          {submitError && <p className={errorClass}>{submitError}</p>}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-accent text-surface font-display font-bold text-sm rounded-xl hover:bg-accent-dark transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-glow-accent"
          >
            {isSubmitting ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Sending...
              </>
            ) : (
              <>
                <Send size={16} />
                Send Message
              </>
            )}
          </button>
        </form>
      )}
    </div>
  )
}
