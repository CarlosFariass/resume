import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Project } from '../types/portfolio' 

const portfolio: Project[] = [ 
  {
    image: '/pluxee.png',
    title: 'Pluxee',
    description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry standard dummy text ever since the 1500s. Lorem Ipsum is simply dummy text of the printing and typesetting industry',
    tags: ['REACT.JS', 'REACT NATIVE', 'TYPESCRIPT'],
  },
  {
    image: '/livelo.png',
    title: 'Livelo',
    description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry standard dummy text ever since the 1500s. Lorem Ipsum is simply dummy text of the printing and typesetting industry',
    tags: ['REACT NATIVE', 'REDUX', 'ATOMIC DESIGN'],
  },
  {
    image: '/caffeine.png',
    title: 'Caffeine Army',
    description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry standard dummy text ever since the 1500s. Lorem Ipsum is simply dummy text of the printing and typesetting industry',
    tags: ['SHOPIFY', 'LIQUID', 'JAVASCRIPT'],
  },
]

export default function Portfolio() {
  const { t } = useTranslation()
  const [showConstruction, setShowConstruction] = useState(false)
  const [clickedTag, setClickedTag] = useState<string | null>(null)
  const lastProjectRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShowConstruction(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.5 }
    )

    if (lastProjectRef.current) {
      observer.observe(lastProjectRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const handleTagClick = (projectIndex: number, tagIndex: number) => {
    setClickedTag(`${projectIndex}-${tagIndex}`)
    setTimeout(() => setClickedTag(null), 2000)
  }

  return (
    <section className="mb-8 pb-6 pt-5">
      <div className="flex justify-between border-b border-[#4A5568] pb-2.5 mb-4 uppercase">
        <span className="font-bold">{t('portfolio')}</span>
        <span>09</span>
      </div>
      <div 
        className="overflow-y-auto"
        style={{
          maxHeight: '400px',
          scrollbarWidth: 'thin',
          scrollbarColor: '#4A5568 #2D3748'
        }}
      >
        <div className="grid gap-10">
          {portfolio.map((project, projectIndex) => (
            <div
              key={projectIndex}
              ref={projectIndex === portfolio.length - 1 ? lastProjectRef : null}
              className={`grid md:grid-cols-2 rounded-xl overflow-hidden shadow-md bg-white dark:bg-neutral-900 min-h-[300px] group ${
                projectIndex % 2 !== 0 ? 'md:[&>*:first-child]:order-last' : ''
              }`}
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
              />
              <div className="p-6 flex flex-col justify-between h-full transition-colors duration-200 group-hover:bg-black group-hover:text-white">
                <div>
                  <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                  <p className="text-gray-700 dark:text-gray-300 group-hover:text-white">
                    {project.description}
                  </p>
                </div>
                <div className="mt-4 flex flex-wrap gap-2 relative">
                  {project.tags.map((tag, tagIndex) => (
                    <div key={tagIndex} className="relative">
                      <span
                        onClick={() => handleTagClick(projectIndex, tagIndex)}
                        className="text-xs font-medium px-3 py-1 rounded-full bg-gray-200 text-black transition-colors duration-200 hover:bg-green-400 hover:text-white cursor-pointer"
                      >
                        {tag}
                      </span>
                      {clickedTag === `${projectIndex}-${tagIndex}` && (
                        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-1 bg-white dark:bg-gray-800 text-black dark:text-white text-xs rounded-md shadow-lg whitespace-nowrap">
                          {t('portfolioNoAction')}
                        <div className="absolute top-full left-1/2 w-2 h-2 bg-white dark:bg-gray-800 transform -translate-x-1/2 -translate-y-1/2 rotate-45"></div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
          
          {showConstruction && (
            <div className="text-center py-6 text-gray-500 dark:text-gray-400 italic animate-pulse">
              {t('portfolioInDevelopment')}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}