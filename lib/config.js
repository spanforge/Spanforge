export const base = 'https://www.getspanforge.com'
export const email = 'sriram@getspanforge.com'
export const description = 'An independent learning, research and advisory hub for AI governance, risk and compliance.'
export const productionIndex = process.env.VERCEL_ENV === 'production' && process.env.SPANFORGE_PUBLISH_APPROVED === '1' && process.env.SPANFORGE_EDITORIAL_PREVIEW !== '1'
