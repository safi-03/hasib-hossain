import './stylesheet/stylesheet.css'
import './stylesheet/responsive.css'
import HassibHeroImg from '../assets/hassibHeroImg.png'
import { useEffect, useState } from 'react'
import Experience from '../Components/Experience/Experience'
import SearchConsole from '../Components/SearchConsole/SearchConsole'
export default function Home() {
  const [experiencecard, setExperiencecard] = useState([])
  const [searchConsole, setSearchConsole] = useState([])

  useEffect(()=>{
    fetch ('../../public/searchconsole.json')
    .then (res => res.json())
    .then (data => {setSearchConsole(data)})
  },[])
  useEffect(() => {
    fetch('../../public/experience.json')
      .then(response => response.json())
      .then(data => { setExperiencecard(data) })
  }, [])

  return (
    <>
      <div className='hero-sec container'>
        <div className='herosec-left'>
          <h1>Hasibul Hossen Shanto</h1>
          <h3> SEO that brings the right customers to your website </h3>
          <p> As a White Hat SEO consultant, I help local businesses and online stores grow through Local SEO, technical SEO, on-page SEO, content strategy, and Google Business Profile optimization. I also focus on GEO, AEO, and AI search visibility to drive sustainable organic growth.</p>
          <div className='hero-btn'>
            <button className='hero-btn-one'>View My Seo Result</button>
            <button className='hero-btn-two'>Discuss Your SE Project</button>
          </div>
        </div>
        <div className='hero-img'>
          <img src={HassibHeroImg} alt="" />
        </div>
        <div className='hero-bg'></div>
      </div>
      {/* About me */}
      <div className='about-sec container'>
        <h1>About me</h1>
        <p>I’m a White Hat SEO Consultant from Bangladesh, helping businesses grow their international search visibility through data-driven strategies. I specialize in Local SEO, Google Business Profile, E-commerce SEO, Technical SEO, On-Page SEO, and Content Optimization. I also focus on GEO, AEO, and LLMO to improve visibility in AI-powered search. Using tools like Google Search Console, I track performance and build strategies that deliver measurable, long-term growth.</p>
      </div>
      {/* Experience and work highlights */}
      <div>
        <div className='about-sec container'>
          <h1>Experience and work highlights</h1>
          <p>Two years of hands-on SEO work for local service businesses and online stores, covering search, Google Business Profile, content and audits.</p>
        </div>
        <div className='experiencecard container'>
          {/* experiencecard */}
          {
            experiencecard.map((card) =>
              <Experience key={card.id} card={card}></Experience>
            )
          }
        </div>

      </div>
      {/* Selected highlights from Search Console */}
      <div className='container search-console'>
        <h1 className=''>Selected highlights from Search Console</h1>
        <div className='search-console-card'>
          {searchConsole.map((c)=>
          <SearchConsole kay={c.id} searchConsole={c} ></SearchConsole> ) }
        </div>
      </div>
    </>
  )
}

