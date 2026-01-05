import React from 'react'

const Footer = () => {
  return (
    <footer className="border-t border-gray-200 py-8 sm:py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm sm:text-base font-medium text-text-secondary">
            © 陈晨的个人说明书
          </p>
          <p className="text-sm text-gray-400 font-medium">
            感谢您的浏览 👋
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

