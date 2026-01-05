import React from 'react'

const Experience = () => {
  const experiences = [
    {
      title: '校园内容创业',
      year: '2021',
      shortDesc: '接触了互联网本地生活行业还未彻底成熟的时代'
    },
    {
      title: '电商运营',
      year: '2023',
      shortDesc: '专注学习“运营”的底层逻辑'
    },
    {
      title: '互联网行业销售',
      year: '2024',
      shortDesc: '也是呆过大厂了，摇身一变高级牛马'
    },
    {
      title: '连锁实体',
      year: '至今',
      shortDesc: '江湖不是打打杀杀🤣'
    }
  ]

  return (
    <section id="experience" className="py-12 sm:py-16 lg:py-20 pb-6 sm:pb-8 lg:pb-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold mb-8 sm:mb-12 text-center text-text-primary">
          经历
        </h2>
        
        {/* Full Screen Fixed Layout - No Scroll */}
        <div className="relative w-full">
          <div className="relative flex w-full justify-between items-center" style={{ paddingTop: '120px', paddingBottom: '60px' }}>
            {/* Central Timeline - 50% vertical center */}
            <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-gray-300 z-0"></div>
            
            {/* Experience Items - Auto distribute across screen */}
            {experiences.map((exp, index) => {
              const isOdd = index % 2 === 0 // 索引0,2,4为奇数项（职位在上），索引1,3为偶数项（职位在下）
              
              return (
                <div
                  key={index}
                  className="relative flex-1 flex flex-col items-center justify-center"
                >
                  {/* 奇数项 (Item 1, 3, 5...) - 职位在上方 */}
                  {isOdd ? (
                    <>
                      {/* 1. 职位内容块：职位名称 + 描述 */}
                      <div className="mb-0 text-center">
                        <h3 className="text-sm sm:text-base font-bold text-text-primary whitespace-nowrap mb-1">
                          {exp.title}
                        </h3>
                        {exp.shortDesc && (
                          <p className="text-xs text-text-secondary">
                            {exp.shortDesc}
                          </p>
                        )}
                      </div>
                      
                      {/* 2. 【极长连接线】：连接职位内容块和圆点 */}
                      <div className="border-l border-gray-300 h-32"></div>
                      
                      {/* 3. 圆点（蓝色）：位于中心轴线上 */}
                      <div className="relative w-3 h-3 bg-blue-600 rounded-full ring-4 ring-white z-10 -my-1.5"></div>
                      
                      {/* 4. 年份：紧挨着圆点下方（不需要连接线，增加安全间距） */}
                      <div className="mt-4 text-xs font-semibold text-text-secondary whitespace-nowrap">
                        {exp.year}
                      </div>
                    </>
                  ) : (
                    <>
                      {/* 偶数项 (Item 2, 4...) - 职位在下方 */}
                      {/* 1. 年份：紧挨着圆点上方（不需要连接线，增加安全间距） */}
                      <div className="mb-4 text-xs font-semibold text-text-secondary whitespace-nowrap">
                        {exp.year}
                      </div>
                      
                      {/* 2. 圆点（蓝色）：位于中心轴线上 */}
                      <div className="relative w-3 h-3 bg-blue-600 rounded-full ring-4 ring-white z-10 -my-1.5"></div>
                      
                      {/* 3. 【极长连接线】：连接圆点和下方职位内容块 */}
                      <div className="border-l border-gray-300 h-32"></div>
                      
                      {/* 4. 职位内容块：职位名称 + 描述 */}
                      <div className="mt-0 text-center">
                        <h3 className="text-sm sm:text-base font-bold text-text-primary whitespace-nowrap mb-1">
                          {exp.title}
                        </h3>
                        {exp.shortDesc && (
                          <p className="text-xs text-text-secondary">
                            {exp.shortDesc}
                          </p>
                        )}
                      </div>
                    </>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience

