'use server'

import { createClient } from '@/lib/supabase/server'

const allowedEnquiryTypes = new Set([
  'general',
  'podcast',
  'collaboration',
  'organisation',
])

function readText(formData: FormData, name: string) {
  const value = formData.get(name)
  return typeof value === 'string' ? value.trim() : ''
}

export async function submitContactEnquiry(formData: FormData) {
  const fullName = readText(formData, 'name')
  const email = readText(formData, 'email')
  const subject = readText(formData, 'subject')
  const enquiryType = readText(formData, 'enquiryType')
  const message = readText(formData, 'message')

  if (!fullName || !email || !subject || !enquiryType || !message) {
    return {
      ok: false,
      message: 'Please complete all required fields before sending your enquiry.',
    }
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, message: 'Please enter a valid email address.' }
  }

  if (!allowedEnquiryTypes.has(enquiryType)) {
    return { ok: false, message: 'Please select a valid enquiry type.' }
  }

  try {
    const supabase = await createClient()
    const { error } = await supabase.from('contact_enquiries').insert({
      full_name: fullName,
      email,
      subject,
      enquiry_type: enquiryType,
      message,
    })

    if (error) {
      return {
        ok: false,
        message: 'We could not save your enquiry. Please try again later.',
      }
    }

    return { ok: true, message: 'Thank you. Your enquiry has been sent.' }
  } catch {
    return {
      ok: false,
      message: 'We could not save your enquiry. Please try again later.',
    }
  }
}
