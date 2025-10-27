import { useState } from 'react'
import './App.css'
import Navbar  from './assets/Navbar.jsx'
import theBand from './assets/images/theBand.jpg'


function App() {


  return (
    <>
      <Navbar />
      <main>
        <article className='band-intro'>
          <h1>a great big pile of leaves fan page!!!</h1>
          <img src={theBand} alt='image of the band'></img>
          <p>A Great Big Pile of Leaves is my favorite band. I first heard them on Spotify. I can't remember how
            it came to me but I do remember that the first song I'd heard was 'Work Eat Sleep'. Being an overworked college
            student (working 35 - 40 hours a week while being full time at school) the song really resonated with me. I didn't do 
            too much digging on the band at the time, but little by little more songs had came to me, notably 'Vampires in Love' and
            'Snack Attack'. Eventually I came to notice the band really had something in their sound that I liked so I started to
            listen to them album by album. There is not a song I don't like by them. I love this band sm
          </p>
          <p>The band started with Pete Weiland (vocals, guitar) and Tyler Soucy (drums) who I think are childhood friends? Apparently
            from the wikipedia page they were playing in a band called Farewell to Arms that broke up. After which the pair moved to
            Brooklyn, NY where they began to write and record their first two EPs 'The Fiery Works' and 'The Fiery Works II'. Tucker 
            Yaro (bass, vocals) then joined the band and the three began to play live shows.
          </p>
        </article>
      </main>
    </>
  )
}

export default App
