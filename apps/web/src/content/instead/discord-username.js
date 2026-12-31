// The rules since 2023: lowercase, 2 to 32 characters, no # tag.
export function isDiscordUsername(name) {
  return /^[a-z0-9_.]{2,32}$/.test(name) && !name.includes('..')
}
