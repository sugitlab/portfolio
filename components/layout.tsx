import Navbar from './navbar'
import Footer from './footer'

export type LayoutProps = {
  children: React.ReactNode
  narrow?: boolean
}

export default function Layout(props: LayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className={`mx-auto w-full flex-1 px-4 pt-6 pb-16 sm:px-6 sm:pt-9 md:pb-20 ${props.narrow ? "max-w-3xl" : "max-w-6xl"}`}>
        {props.children}
      </main>
      <Footer />
    </div>
  )
}
