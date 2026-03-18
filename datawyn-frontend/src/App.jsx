import { useEffect } from 'react'
import AOS from 'aos'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Portfolio from './components/Portfolio'
import WhyUs from './components/WhyUs'
import Testimonials from './components/Testimonials'
import Team from './components/Team'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  useEffect(() => {
    document.body.classList.add('index-page')

    return () => {
      document.body.classList.remove('index-page')
    }
  }, [])

  useEffect(() => {
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false,
    })
    AOS.refresh()

    const initPureCounter = () => {
      if (window.PureCounter) {
        new window.PureCounter()
      }
    }

    const existingScript = document.querySelector('script[data-purecounter="vendor"]')
    if (existingScript) {
      initPureCounter()
      return
    }

    const script = document.createElement('script')
    script.src = '/vendors/purecounter/purecounter_vanilla.js'
    script.async = true
    script.dataset.purecounter = 'vendor'
    script.onload = initPureCounter
    document.body.appendChild(script)
  }, [])

  useEffect(() => {
    const cleanupHandlers = []

    const addListener = (target, eventName, handler, options) => {
      if (!target) return
      target.addEventListener(eventName, handler, options)
      cleanupHandlers.push(() => target.removeEventListener(eventName, handler, options))
    }

    const preloader = document.querySelector('#preloader')
    if (preloader) {
      preloader.remove()
    }

    const scrollTop = document.querySelector('.scroll-top')
    const toggleScrollTop = () => {
      if (!scrollTop) return
      if (window.scrollY > 100) {
        scrollTop.classList.add('active')
      } else {
        scrollTop.classList.remove('active')
      }
    }

    const onScrollTopClick = (e) => {
      e.preventDefault()
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      })
    }

    addListener(document, 'scroll', toggleScrollTop)
    addListener(scrollTop, 'click', onScrollTopClick)
    toggleScrollTop()

    if (window.location.hash) {
      const section = document.querySelector(window.location.hash)
      if (section) {
        setTimeout(() => {
          const scrollMarginTop = getComputedStyle(section).scrollMarginTop
          window.scrollTo({
            top: section.offsetTop - parseInt(scrollMarginTop, 10),
            behavior: 'smooth',
          })
        }, 100)
      }
    }

    const navmenulinks = document.querySelectorAll('.navmenu a')
    const navmenuScrollspy = () => {
      navmenulinks.forEach((navmenulink) => {
        if (!navmenulink.hash) return
        const section = document.querySelector(navmenulink.hash)
        if (!section) return

        const position = window.scrollY + 200
        if (position >= section.offsetTop && position <= section.offsetTop + section.offsetHeight) {
          document.querySelectorAll('.navmenu a.active').forEach((link) => link.classList.remove('active'))
          navmenulink.classList.add('active')
        } else {
          navmenulink.classList.remove('active')
        }
      })
    }

    addListener(document, 'scroll', navmenuScrollspy)
    navmenuScrollspy()

    const ensureScript = (src, key) =>
      new Promise((resolve, reject) => {
        const existing = document.querySelector(`script[data-vendor="${key}"]`)
        if (existing) {
          if (existing.dataset.loaded === 'true') {
            resolve()
            return
          }

          const onLoad = () => resolve()
          const onError = () => reject(new Error(`Failed to load ${key}`))
          existing.addEventListener('load', onLoad, { once: true })
          existing.addEventListener('error', onError, { once: true })
          return
        }

        const script = document.createElement('script')
        script.src = src
        script.async = true
        script.dataset.vendor = key
        script.onload = () => {
          script.dataset.loaded = 'true'
          resolve()
        }
        script.onerror = () => reject(new Error(`Failed to load ${key}`))
        document.body.appendChild(script)
      })

    let glightboxInstance
    const isotopeCleanups = []

    const initExternalBehaviors = async () => {
      try {
        await ensureScript('/vendors/glightbox/js/glightbox.min.js', 'glightbox')
        if (window.GLightbox) {
          glightboxInstance = window.GLightbox({
            selector: '.glightbox',
          })
        }

        await ensureScript('/vendors/imagesloaded/imagesloaded.pkgd.min.js', 'imagesloaded')
        await ensureScript('/vendors/isotope-layout/isotope.pkgd.min.js', 'isotope')

        document.querySelectorAll('.isotope-layout').forEach((isotopeItem) => {
          const layout = isotopeItem.getAttribute('data-layout') ?? 'masonry'
          const filter = isotopeItem.getAttribute('data-default-filter') ?? '*'
          const sort = isotopeItem.getAttribute('data-sort') ?? 'original-order'

          const container = isotopeItem.querySelector('.isotope-container')
          if (!container || !window.imagesLoaded || !window.Isotope) return

          let initIsotope
          window.imagesLoaded(container, () => {
            initIsotope = new window.Isotope(container, {
              itemSelector: '.isotope-item',
              layoutMode: layout,
              filter,
              sortBy: sort,
            })
          })

          const filterCleanups = []
          isotopeItem.querySelectorAll('.isotope-filters li').forEach((filterBtn) => {
            const onFilterClick = () => {
              const activeFilter = isotopeItem.querySelector('.isotope-filters .filter-active')
              if (activeFilter) {
                activeFilter.classList.remove('filter-active')
              }

              filterBtn.classList.add('filter-active')
              if (initIsotope) {
                initIsotope.arrange({
                  filter: filterBtn.getAttribute('data-filter'),
                })
              }

              AOS.refresh()
            }

            filterBtn.addEventListener('click', onFilterClick, false)
            filterCleanups.push(() => filterBtn.removeEventListener('click', onFilterClick, false))
          })

          isotopeCleanups.push(() => {
            filterCleanups.forEach((cleanup) => cleanup())
            if (initIsotope && typeof initIsotope.destroy === 'function') {
              initIsotope.destroy()
            }
          })
        })
      } catch {
        return
      }
    }

    initExternalBehaviors()

    return () => {
      cleanupHandlers.forEach((cleanup) => cleanup())
      isotopeCleanups.forEach((cleanup) => cleanup())

      if (glightboxInstance && typeof glightboxInstance.destroy === 'function') {
        glightboxInstance.destroy()
      }
    }
  }, [])

  return (
    <>
      <Navbar />
      <main className="main">
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <WhyUs />
        <Testimonials />
        <Team />
        <Contact />
      </main>
      <Footer />
      <a href="#" id="scroll-top" className="scroll-top d-flex align-items-center justify-content-center">
        <i className="bi bi-arrow-up-short"></i>
      </a>
      <div id="preloader"></div>
    </>
  )
}

export default App
