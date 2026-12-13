import React from 'react'
import { motion, MotionConfig, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { Github, ArrowDown, ArrowUpRight } from 'lucide-react'
import About from './components/About'
import TechStack from './components/TechStack'
import Projects from './components/Projects'

const github = 'https://github.com/muhammadsolih112'
const links = ['About', 'Skills', 'Projects', 'Contact']

export default function App() {
  const { scrollY, scrollYProgress } = useScroll()
  const reduced = useReducedMotion()
  const rotate = useTransform(scrollY, [0, 1100], [0, 115])
  const y = useTransform(scrollY, [0, 1000], [0, 150])
  return <MotionConfig reducedMotion="user">
    <header>
      <nav>
        <a className="mark" href="#home" aria-label="Home">MS<span>.</span></a>
        {links.map(label => <a key={label} href={'#'+label.toLowerCase()}>{label}</a>)}
        <a href={github} aria-label="GitHub"><Github size={21}/></a>
      </nav>
      <motion.div className="progress" style={{scaleX:scrollYProgress}}/>
    </header>
    <main>
      <section id="home">
        <div>
          <small>AI & WEB DEVELOPMENT</small>
          <h1>Muhammad<br/><span>Solih</span></h1>
          <p>I build web apps with AI in Namangan, Uzbekistan. Soon, I’ll start studying cybersecurity.</p>
          <div className="actions">
            <a className="primary" href="#projects">View projects <ArrowDown size={18}/></a>
            <a href="#contact">Get in touch <ArrowUpRight size={18}/></a>
          </div>
        </div>
        <motion.svg aria-hidden="true" viewBox="-255 -255 510 510" style={reduced ? {} : {rotate,y}}>
          <defs>
            <linearGradient id="strand" x2="1" y2="1">
              <stop stopColor="#68f8ff"/><stop offset=".45" stopColor="#9080ff"/><stop offset="1" stopColor="#dc84ff"/>
            </linearGradient>
          </defs>
          <g fill="none" stroke="url(#strand)" strokeWidth=".95">
            {Array.from({length:150},(_,i)=>{
              const a=i*Math.PI/75
              return <ellipse key={i} cx={128+24*Math.cos(3*a)} cy="0" rx="73" ry="108"
                transform={'rotate('+i*2.4+') rotate('+i*3.6+' '+(128+24*Math.cos(3*a))+' 0)'}/>
            })}
          </g>
        </motion.svg>
      </section>
      <About/>
      <TechStack/>
      <Projects/>
      <motion.section id="contact" initial={{opacity:0,y:40}} whileInView={{opacity:1,y:0}} transition={{duration:.7}} viewport={{once:true}}>
        <small>CONTACT</small>
        <h2>Let’s build together.</h2>
        <div className="actions">
          <a className="primary" href="mailto:igamberdiyevmuhammadsolih77@gmail.com">Email me <ArrowUpRight size={18}/></a>
          <a href="https://t.me/Iego_oI">Telegram</a>
          <a href="https://instagram.com/hirooosama">Instagram</a>
        </div>
      </motion.section>
    </main>
    <footer>© {new Date().getFullYear()} Muhammad Solih <a href="#home">Back to top ↑</a></footer>
  </MotionConfig>
}
