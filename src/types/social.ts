export type SocialPlatform = 'github' | 'linkedin' | 'twitter' | 'email'

export interface SocialLink {
  platform: SocialPlatform
  url: string
  label: string
}
