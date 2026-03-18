export const MAX_TESTIMONIAL_CHARACTERS = 150
export const MAX_TESTIMONIAL_LINES = 6

export const getCharacterCount = (message = '') => Array.from(message.trim()).length

export const getRemainingCharacters = (message = '', limit = MAX_TESTIMONIAL_CHARACTERS) => {
  return limit - getCharacterCount(message)
}

export const isWithinCharacterLimit = (message = '', limit = MAX_TESTIMONIAL_CHARACTERS) => {
  return getCharacterCount(message) <= limit
}

export const getTestimonialSubmitState = (message = '', limit = MAX_TESTIMONIAL_CHARACTERS) => {
  const remaining = getRemainingCharacters(message, limit)
  const isValid = remaining >= 0

  return {
    isValid,
    isDisabled: !isValid,
    remaining,
    count: getCharacterCount(message),
    limit,
  }
}

export const validateTestimonialsOrThrow = (cards, limit = MAX_TESTIMONIAL_CHARACTERS) => {
  cards.forEach((card) => {
    if (!isWithinCharacterLimit(card.message, limit)) {
      throw new Error(
        `Testimonial "${card.name}" exceeds ${limit} characters. Current: ${getCharacterCount(card.message)}`,
      )
    }
  })

  return true
}
