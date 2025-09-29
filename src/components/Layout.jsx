import React from 'react'
import Header from './Header'

import { Outlet } from 'react-router-dom'
import Footer from './Footer'
import Theme from './Theme'
import PageTitleHandler from './PageTitileHandler'
import ScrollToTop from './ScrollToTop'

function Layout() {
  return (
   <>
   <PageTitleHandler/>
   <ScrollToTop/>
   <Header/>
  
   <Outlet/>
   <Footer/>
   
   </>
  )
}

export default Layout