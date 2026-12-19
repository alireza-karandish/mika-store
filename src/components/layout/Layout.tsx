import React from 'react'
import Header from './Header'
import Footer from './Footer' // تغییر: import جدید (بعد از ساخت Footer)
import Container from './Container'
interface IlayoutProps{
    children:React.ReactNode
}

function Layout({children}:IlayoutProps) {
  return (
    <div className="flex min-h-screen flex-col"> {/* تغییر: ستونی با حداقل ارتفاع صفحه */}
         <Header/>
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