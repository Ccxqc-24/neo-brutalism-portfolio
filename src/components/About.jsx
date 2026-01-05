import React from 'react'

const About = () => {
  return (
    <section id="about" className="py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-bento-card rounded-2xl shadow-soft p-8 sm:p-12 lg:p-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold mb-8 sm:mb-12 text-text-primary">
              关于我
            </h2>
            <div className="space-y-6">
              <p className="text-base sm:text-lg lg:text-xl text-text-secondary leading-relaxed">
                你好呀，我是CC，当然你可能见过很多个CC，不过我可能是Creator，challenger👀
              </p>
              <p className="text-base sm:text-lg lg:text-xl text-text-secondary leading-relaxed">
                简历上没有的东西：糊弄学博士、领导画饼过敏症患者、拖延症初级、白日梦研究专家杂七杂八，这都是我。
              </p>
              <p className="text-base sm:text-lg lg:text-xl text-text-secondary leading-relaxed">
                我最近有在关注Vibe coding，正在努力产出能真正落地应用的小工具！当然如果可以帮到你，很期待与你的连接，我们可以一起聊天聊地聊点别的🤏
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About

