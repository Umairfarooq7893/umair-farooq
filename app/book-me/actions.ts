'use server'

import { createClient } from '@/lib/supabase/server'

const allowedRequestTypes = new Set([
  'podcast-guest',
  'collaboration',
  'institutional-conversation',
])

const allowedLocations = new Set([
  'your-location',
  'umair-location',
  'podcast-studio',
])

function readText(formData: FormData, name: string) {
  const value = formData.get(name)
  return typeof value === 'string' ? value.trim() : ''
}

export async function submitBookingRequest(formData: FormData) {
  const fullName = readText(formData, 'fullName')
  const organisation = readText(formData, 'organisation')
  const email = readText(formData, 'email')
  const phone = readText(formData, 'phone')
  const requestType = readText(formData, 'requestType')
  const preferredLocation = readText(formData, 'preferredLocation')
  const preferredDate = readText(formData, 'preferredDate')
  const topic = readText(formData, 'topic')

  if (!fullName || !email || !requestType || !preferredLocation || !topic) {
    return {
      ok: false,
      message: 'Please complete all required fields before sending your request.',
    }
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, message: 'Please enter a valid email address.' }
  }

  if (!allowedRequestTypes.has(requestType)) {
    return { ok: false, message: 'Please select a valid request type.' }
  }

  if (!allowedLocations.has(preferredLocation)) {
    return { ok: false, message: 'Please select a valid preferred location.' }
  }

  if (phone) {
    const digits = phone.replace(/\D/g, '')
    if (!/^\+?[\d().\s-]+$/.test(phone) || digits.length < 7 || digits.length > 15) {
      return { ok: false, message: 'Please enter a valid phone number.' }
    }
  }

  if (preferredDate) {
    const parsedDate = new Date(`${preferredDate}T00:00:00.000Z`)
    if (
      Number.isNaN(parsedDate.getTime()) ||
      parsedDate.toISOString().slice(0, 10) !== preferredDate
    ) {
      return { ok: false, message: 'Please enter a valid preferred date.' }
    }
  }

  try {
    const supabase = await createClient()
    const { error } = await supabase.from('bookings').insert({
      full_name: fullName,
      organisation: organisation || null,
      email,
      phone: phone || null,
      request_type: requestType,
      preferred_location: preferredLocation,
      preferred_date: preferredDate || null,
      topic,
    })

    if (error) {
      return {
        ok: false,
        message: 'We could not save your booking request. Please try again later.',
      }
    }

    return {
      ok: true,
      message: 'Thank you. Your booking request has been sent.',
    }
  } catch {
    return {
      ok: false,
      message: 'We could not save your booking request. Please try again later.',
    }
  }
}
