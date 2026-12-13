import React from 'react'
import { motion, MotionConfig, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { Github, ArrowDown, ArrowUpRight } from 'lucide-react'
import About from './components/About'
import TechStack from './components/TechStack'
import Projects from './components/Projects'

const github = 'https://github.com/muhammadsolih112'
const links = {about:'Men haqimda', skills:'Ko‘nikmalar', projects:'Loyihalar', contact:'Aloqa'}

export default function App() {
  const { scrollY, scrollYProgress } = useScroll()
  const reduced = useReducedMotion()
  const rotate = useTransform(scrollY, [0, 1100], [0, 115])
  const y = useTransform(scrollY, [0, 1000], [0, -65])
  return <MotionConfig reducedMotion="user">
    <header>
      <nav>
        <a className="mark" href="#home" aria-label="Bosh sahifa">MS<span>.</span></a>
        {Object.entries(links).map(([id,label]) => <a key={label} href={'#'+id}>{label}</a>)}
        <a href={github} aria-label="GitHub"><Github size={21}/></a>
      </nav>
      <motion.div className="progress" style={{scaleX:scrollYProgress}}/>
    </header>
    <main>
      <section id="home">
        <div>
          <small>SUN’IY INTELLEKT VA VEB-DASTURLASH</small>
          <h1>Muhammad<br/><span>Solih</span></h1>
          <p>Men namanganlik veb-dasturchiman. Sun’iy intellekt yordamida veb-ilovalar yarataman. Tez orada kiberxavfsizlikni o‘rganishni boshlayman.</p>
          <div className="actions">
            <a className="primary" href="#projects">Loyihalarim <ArrowDown size={18}/></a>
            <a href="#contact">Bog‘lanish <ArrowUpRight size={18}/></a>
          </div>
        </div>
        <motion.svg aria-hidden="true" viewBox="-255 -255 510 510" style={reduced ? {} : {rotate,y}}>
          <defs>
            <linearGradient id="strand" x2="1" y2="1">
              <stop stopColor="#68f8ff"/><stop offset=".45" stopColor="#9080ff"/><stop offset="1" stopColor="#dc84ff"/>
            </linearGradient>
          </defs>
          <g className="orbit" fill="none" stroke="url(#strand)" strokeWidth=".95">
            {Array.from({length:100},(_,i)=>{
              const a=i*Math.PI/50
              return <ellipse key={i} cx={128+24*Math.cos(3*a)} cy="0" rx="73" ry="108"
                transform={'rotate('+i*3.6+') rotate('+i*5.4+' '+(128+24*Math.cos(3*a))+' 0)'}/>
            })}
          </g>
        </motion.svg>
      </section>
      <About/>
      <TechStack/>
      <Projects/>
      <motion.section id="contact" initial={{opacity:0,y:40}} whileInView={{opacity:1,y:0}} transition={{duration:.7}} viewport={{amount:.2}}>
        <small>ALOQA</small>
        <h2>Birga loyiha qilamizmi?</h2>
        <div className="actions">
          <a className="primary" href="mailto:igamberdiyevmuhammadsolih77@gmail.com">Xat yozish <ArrowUpRight size={18}/></a>
          <a href="https://t.me/Iego_oI">Telegram</a>
          <a href="https://instagram.com/hirooosama">Instagram</a>
        </div>
      </motion.section>
    </main>
    <footer>© {new Date().getFullYear()} Muhammad Solih <a href="#home">Yuqoriga ↑</a></footer>
  </MotionConfig>
}
