export const MAX_PORTFOLIO_DESCRIPTION_CHARACTERS = 120
export const MAX_PORTFOLIO_DESCRIPTION_LINES = 3

export const getPortfolioDescriptionCount = (description = '') => Array.from(description.trim()).length

export const getPortfolioRemainingCharacters = (
  description = '',
  limit = MAX_PORTFOLIO_DESCRIPTION_CHARACTERS,
) => {
  return limit - getPortfolioDescriptionCount(description)
}

export const isPortfolioDescriptionWithinLimit = (
  description = '',
  limit = MAX_PORTFOLIO_DESCRIPTION_CHARACTERS,
) => {
  return getPortfolioDescriptionCount(description) <= limit
}

export const getPortfolioSubmitState = (
  description = '',
  limit = MAX_PORTFOLIO_DESCRIPTION_CHARACTERS,
) => {
  const remaining = getPortfolioRemainingCharacters(description, limit)
  const isValid = remaining >= 0

  return {
    isValid,
    isDisabled: !isValid,
    remaining,
    count: getPortfolioDescriptionCount(description),
    limit,
  }
}

export const validatePortfolioDescriptionsOrThrow = (
  projects,
  limit = MAX_PORTFOLIO_DESCRIPTION_CHARACTERS,
) => {
  projects.forEach((project) => {
    if (!isPortfolioDescriptionWithinLimit(project.description, limit)) {
      throw new Error(
        `Portfolio "${project.title}" exceeds ${limit} characters. Current: ${getPortfolioDescriptionCount(project.description)}`,
      )
    }
  })

  return true
}
