import React from 'react'

const Marquee = () => {
  const tags = ['拥抱变化',  'Vibe Codinginging', '互联网打工人0.4版本','80%浓度的ENTP','广结善缘','长线思考']
  const repeatedTags = [...tags, ...tags, ...tags] // 重复以确保无缝滚动

  return (
    <div className="py-8 sm:py-12 overflow-hidden bg-black border-y-3 border-black relative">
      <div className="flex animate-marquee whitespace-nowrap">
        {repeatedTags.map((tag, index) => (
          <div key={index} className="inline-flex items-center mx-8 flex-shrink-0">
            <span className="text-white font-bold text-xl sm:text-2xl lg:text-3xl">
              {tag}
            </span>
            <span className="text-neo-yellow font-bold text-2xl sm:text-3xl lg:text-4xl mx-8">
              •
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Marquee

