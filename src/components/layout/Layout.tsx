import React, { Suspense } from 'react' // تغییر: Suspense
import Header from './Header'
import Footer from './Footer' // تغییر: import جدید (بعد از ساخت Footer)
import Container from './Container'
export const instant = false;
interface IlayoutProps{
    children:React.ReactNode
}

function Layout({children}:IlayoutProps) {
  return (
    <div className="flex min-h-screen flex-col"> {/* تغییر: ستونی با حداقل ارتفاع صفحه */}
         <Suspense fallback={<div className="h-32" />}> {/* تغییر: لازم برای usePathname */}
           <Header/>
         </Suspense>
      <main className="flex-1"> {/* تغییر: main فضای خالی را می‌گیرد و Footer را پایین نگه می‌دارد */}
        <Container>
          {children}
        </Container>
      </main>
      <Footer /> {/* تغییر: Footer بیرون از Container */}
    </div>
  )
}

export default Layout