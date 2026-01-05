import React from 'react'
import { Music, Headphones, Dumbbell, BookOpen, Utensils, Plane, MapPin, Camera } from 'lucide-react'

const Hobbies = () => {
  const hobbiesData = [
    { id: 1, name: '音乐', icon: Music },
    { id: 2, name: '健身', icon: Dumbbell },
    { id: 3, name: '读书', icon: BookOpen },
    { id: 4, name: '美食', icon: Utensils },
    { id: 5, name: '旅行', icon: Plane },
    { id: 6, name: '摄影', icon: Camera }
  ]

  return (
    <section id="hobbies" className="pt-8 sm:pt-12 lg:pt-16 pb-16 sm:pb-20 lg:pb-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold mb-12 sm:mb-16 text-center text-text-primary">
          爱好与兴趣
        </h2>
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 gap-4 sm:gap-6">
            {hobbiesData.map((hobby) => {
              const Icon = hobby.icon
              return (
                <div
                  key={hobby.id}
                  className="bg-bento-card rounded-2xl shadow-soft p-4 sm:p-6 text-center hover:shadow-soft-lg transition-all cursor-pointer hover:scale-[1.02] active:scale-[0.98] flex flex-col justify-center"
                >
                  <div className="flex flex-col items-center gap-2 sm:gap-3">
                    <div className="bg-gray-100 rounded-xl p-3 sm:p-4">
                      <Icon className="w-6 h-6 sm:w-8 sm:h-8 text-text-primary" />
                    </div>
                    <span className="font-medium text-base sm:text-lg lg:text-xl text-text-primary">
                      {hobby.name}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hobbies

