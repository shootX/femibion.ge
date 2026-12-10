import { getSiteTexts } from '@/lib/texts'
import { getImagePaths } from '@/lib/images-server'
import { Header } from '@/components/femibion/header'
import { SiteSchema } from '@/components/femibion/site-schema'

export const revalidate = 3600

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [texts, images] = await Promise.all([getSiteTexts(), getImagePaths()])
  return (
    <>
      <SiteSchema />
      <Header texts={texts.header} images={images} />
      {children}
    </>
  )
}
