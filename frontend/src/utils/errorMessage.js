// turns an axios error into a message that's ok to show the user.
// never shows stack traces or raw error objects

// only use the backend message if it's a normal short string
function backendMessage(data) {
  if (data && typeof data.message === 'string' && data.message.length < 300) {
    return data.message
  }
  return null
}

// 400 validation errors -> { field: message } so forms can show them under each input
export function getFieldErrors(error) {
  const list = error?.response?.data?.errors
  if (error?.response?.status !== 400 || !Array.isArray(list)) return {}

  const result = {}
  list.forEach((e) => {
    if (e && typeof e.field === 'string' && typeof e.message === 'string' && !result[e.field]) {
      result[e.field] = e.message
    }
  })
  return result
}

export function getErrorMessage(error) {
  // no response at all = server down, no internet, or timeout
  if (!error?.response) {
    if (error?.code === 'ECONNABORTED') {
      return 'The server took too long to respond. Please try again.'
    }
    return "Can't reach the server. Check your connection or try again later."
  }

  const { status, data } = error.response
  const msg = backendMessage(data)

  switch (status) {
    case 400: {
      // show the validation messages from the backend
      const list = Array.isArray(data?.errors) ? data.errors : []
      const messages = list
        .map((e) => (typeof e?.message === 'string' ? e.message : null))
        .filter(Boolean)
      if (messages.length > 0) {
        return `Please fix the following: ${[...new Set(messages)].join('. ')}.`
      }
      return msg || 'Some of the info you entered is not valid.'
    }
    case 401:
      if (msg && msg.toLowerCase().includes('expired')) {
        return 'Your session has expired. Please log in again.'
      }
      return msg || 'Please log in to continue.'
    case 403:
      return "You don't have permission to view or change this employee."
    case 404:
      return 'Not found. It may have been deleted or the link is wrong.'
    case 409:
      return msg || 'That already exists.'
    case 413:
      return 'The picture is too large. Max size is 2 MB.'
    case 429:
      return msg || 'Too many attempts. Please wait a few minutes and try again.'
    default:
      if (status >= 500) {
        return 'Something went wrong on the server. Please try again later.'
      }
      return 'Something went wrong. Please try again.'
  }
}
