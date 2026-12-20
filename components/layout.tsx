import Navbar from './navbar'
import Footer from './footer'

export type LayoutProps = {
  children: React.ReactNode
}

export default function Layout(props: LayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pt-10 pb-16 md:px-6 md:pb-20">
        {props.children}
      </main>
      <Footer />
    </div>
  )
}
