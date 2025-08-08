import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Header from './components/header'
import TemplateList from './components/List_Template'
import SubtitlePreview from './components/Preview'
import Cart from './components/Cart'
import Toast from './components/Toast'

export default function App() {
  return (
    <>
      <Header />
      <div className="flex min-h-screen">
        <div className="flex-1 p-4">
       
          <SubtitlePreview />
        </div>
        <Cart />
      </div>
      <Toast />
    </>
  );
}

