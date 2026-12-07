export function checkEmail(value) {
  if (!value.trim()) return 'Enter your email address'
  if (!/^\S+@\S+\.\S+$/.test(value.trim())) return 'Enter an email address like name@example.com'
  return ''
}
