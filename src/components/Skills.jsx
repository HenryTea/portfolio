import { motion } from 'framer-motion'
import { Languages } from 'lucide-react'
import {
  SiBlender,
  SiBootstrap,
  SiGit,
  SiHtml5,
  SiMysql,
  SiSass,
  SiTypescript,
} from 'react-icons/si'
import cIcon from '../assets/C.svg'
import cppIcon from '../assets/C++.svg'
import chinaIcon from '../assets/china.svg'
import cssIcon from '../assets/css.svg'
import engIcon from '../assets/eng.svg'
import figmaIcon from '../assets/figma.svg'
import japIcon from '../assets/Jap.svg'
import jsIcon from '../assets/js.svg'
import mongodbIcon from '../assets/Mongodb.png'
import nodejsIcon from '../assets/NodeJS.png'
import reactIcon from '../assets/react.svg'
import vieIcon from '../assets/Vie.svg'
import { SKILL_GROUPS } from '../data/portfolioData'
import SectionHeading from './ui/SectionHeading'

const imageIconMap = {
  css3: cssIcon,
  javascript: jsIcon,
  react: reactIcon,
  figma: figmaIcon,
  nodejs: nodejsIcon,
  mongodb: mongodbIcon,
  english: engIcon,
  vietnamese: vieIcon,
  japanese: japIcon,
  chinese: chinaIcon,
  cplusplus: cppIcon,
  c: cIcon,
}

const flagKeys = new Set(['english', 'vietnamese', 'japanese', 'chinese'])

const vectorIconMap = {
  html5: SiHtml5,
  sass: SiSass,
  bootstrap: SiBootstrap,
  git: SiGit,
  mysql: SiMysql,
  typescript: SiTypescript,
  blender: SiBlender,
}

const itemTransition = (index) => ({
  duration: 0.45,
  delay: (index % 4) * 0.06,
  ease: [0.22, 1, 0.36, 1],
})

export default function Skills() {
  return (
    <section id="skills" className="bg-radial-soft pb-24 pt-12 sm:pb-32">
      <div className="mx-auto max-w-[1000px] px-6 sm:px-10">
        <div className="text-center">
          <SectionHeading>SKILLS</SectionHeading>
        </div>

        <div className="mt-16 space-y-16 sm:mt-20 sm:space-y-20">
          {SKILL_GROUPS.map((group) => (
            <div key={group.id}>
              <motion.h3
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4 }}
                className="font-montserrat text-xl font-bold tracking-[0.18em] text-black sm:text-[26px]"
              >
                {group.title}
              </motion.h3>

              <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-4 sm:gap-y-14">
                {group.items.map((skill, index) => {
                  const customImg = imageIconMap[skill.icon]
                  const isFlag = flagKeys.has(skill.icon)
                  const Icon = vectorIconMap[skill.icon] || Languages

                  return (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.1 }}
                      transition={itemTransition(index)}
                      className="group flex flex-col items-center justify-center text-center"
                    >
                      {customImg ? (
                        <div className="flex h-16 w-16 items-center justify-center sm:h-20 sm:w-20">
                          <img
                            src={customImg}
                            alt={skill.name}
                            className={`h-full w-full object-contain transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110 ${
                              isFlag
                                ? 'rounded-full ring-1 ring-black/10 shadow-xs'
                                : ''
                            }`}
                          />
                        </div>
                      ) : (
                        <Icon
                          className="h-16 w-16 transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110 sm:h-20 sm:w-20"
                          style={{ color: skill.color }}
                          aria-hidden="true"
                        />
                      )}
                      <span className="mt-4 font-montserrat text-xs font-medium tracking-[0.14em] text-black sm:text-[15px]">
                        {skill.name}
                      </span>
                    </motion.div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
