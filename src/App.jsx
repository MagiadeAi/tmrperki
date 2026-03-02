import Header from './components/Header'
import Hero from './components/Hero'
import VideoGrid from './components/VideoGrid'
import Testimonials from './components/Testimonials'
import About from './components/About'
import Contact from './components/Contact'

// We will pass the Cloudinary links directly to these sections
const shortFormVideos = [
  { id: '4_cjdcbp', url: 'https://res.cloudinary.com/dksrjgxdr/video/upload/v1772491678/4_cjdcbp.mp4', title: 'Highlight 1' },
  { id: '3_xmmzvp', url: 'https://res.cloudinary.com/dksrjgxdr/video/upload/v1772491679/3_xmmzvp.mp4', title: 'Highlight 2' },
  { id: '2_cyom6t', url: 'https://res.cloudinary.com/dksrjgxdr/video/upload/v1772491676/2_cyom6t.mp4', title: 'Highlight 3' },
  { id: '1_ji1bpl', url: 'https://res.cloudinary.com/dksrjgxdr/video/upload/v1772491675/1_ji1bpl.mp4', title: 'Highlight 4' },
]

const longFormVideos = [
  { id: '1_qpiga0', url: 'https://res.cloudinary.com/dksrjgxdr/video/upload/v1772491796/1_qpiga0.mp4', title: 'Cinematic 1' },
  { id: '2_spwqro', url: 'https://res.cloudinary.com/dksrjgxdr/video/upload/v1772491792/2_spwqro.mp4', title: 'Cinematic 2' },
]

function App() {
  return (
    <>
      <Header />
      <Hero />
      <main id="works">
        <div id="short-form">
          <VideoGrid
            title="Short Form"
            videos={shortFormVideos}
            aspectRatio="9:16"
          />
        </div>
        <div id="long-form">
          <VideoGrid
            title="Long Form"
            videos={longFormVideos}
            aspectRatio="16:9"
          />
        </div>
      </main>
      <Testimonials />
      <About />
      <Contact />
    </>
  )
}

export default App

