import { useState, type FormEvent } from 'react'
import './App.css'

type Language = 'en' | 'es'

type VehicleState = {
  year: string
  make: string
  model: string
  trim: string
}

type Guide = {
  title: string
  text: string
}

type Brand = {
  name: string
  description: string
}

const content = {
  en: {
    nav: {
      find: 'Find Tires',
      compare: 'Compare',
      brands: 'Brands',
      guides: 'Buying Guides',
      deals: 'Deals',
    },
    hero: {
      eyebrow: 'TIRES • WHEELS • AUTOMOTIVE',
      title: 'Find the right tires for your vehicle.',
      text:
        'Search by vehicle or tire size, explore your options, and make a more informed purchase.',
      primary: 'Find My Tires',
      secondary: 'Compare Tires',
      vehicleTitle: 'Find tires for your vehicle',
      vehicleText:
        'Start with your vehicle and discover the right tire size and options.',
      year: 'Year',
      make: 'Make',
      model: 'Model',
      trim: 'Trim',
      select: 'Select',
      search: 'Find Tires',
      sizeTitle: 'Know your tire size?',
      sizePlaceholder: 'Example: 225/65R17',
      sizeButton: 'Search Size',
      guideLabel: 'NOT SURE WHAT YOU NEED?',
      guideTitle: 'Learn before you buy.',
      guideButton: 'Explore Buying Guides',
    },
    explore: {
      kicker: 'EXPLORE',
      title: 'Shop smarter. Research first.',
      text:
        'Useful automotive information built to help U.S. drivers understand their options before buying.',
      cards: [
        {
          title: 'Find Tires',
          text:
            'Search by vehicle or tire size and narrow down the options that fit your needs.',
          action: 'Find tires',
        },
        {
          title: 'Compare Tires',
          text:
            'Evaluate important specifications, features, and buying considerations.',
          action: 'Compare tires',
        },
        {
          title: 'Buying Guides',
          text:
            'Understand tire types, sizes, ratings, maintenance, and more.',
          action: 'Read guides',
        },
      ],
    },
    guides: {
      kicker: 'BUYING GUIDES',
      title: 'Learn before you buy.',
      text:
        'Practical guides covering the questions drivers commonly ask before choosing tires and automotive products.',
      items: [
        {
          title: 'Understanding Tire Sizes',
          text:
            'Learn how numbers and letters on a tire describe width, aspect ratio, construction, diameter, and fit.',
        },
        {
          title: 'All-Season vs. Performance Tires',
          text:
            'Understand the main differences in handling, comfort, weather capability, and everyday use.',
        },
        {
          title: 'How to Choose Tires',
          text:
            'Key factors to consider including driving conditions, vehicle type, mileage, comfort, and budget.',
        },
        {
          title: 'Tire Maintenance Basics',
          text:
            'Learn about inflation, tread depth, rotation, alignment, and other routine considerations.',
        },
      ] as Guide[],
    },
    brands: {
      kicker: 'TIRE BRANDS',
      title: 'Explore tire brands.',
      text:
        'Research brand categories and product lines as our catalog and comparison tools continue to grow.',
      items: [
        {
          name: 'Michelin',
          description: 'Explore passenger, SUV, truck, and performance tire categories.',
        },
        {
          name: 'Goodyear',
          description: 'Explore everyday, touring, SUV, truck, and performance options.',
        },
        {
          name: 'Bridgestone',
          description: 'Explore touring, performance, truck, and all-season categories.',
        },
        {
          name: 'Continental',
          description: 'Explore passenger, performance, touring, and SUV categories.',
        },
        {
          name: 'Pirelli',
          description: 'Explore performance, premium, SUV, and passenger categories.',
        },
        {
          name: 'BFGoodrich',
          description: 'Explore truck, SUV, all-terrain, and performance categories.',
        },
      ] as Brand[],
    },
    deals: {
      kicker: 'DEALS',
      title: 'Tire deals are coming.',
      text:
        'We are preparing a dedicated deals section where shoppers can discover relevant offers from participating retailers and partners.',
      badge: 'COMING SOON',
      button: 'Explore Tires',
    },
    compare: {
      kicker: 'COMPARE',
      title: 'Compare the tires you are considering.',
      text:
        'Our comparison experience will make it easier to review specifications, features, value, and other buying considerations side by side.',
      points: [
        'Tire size and fit',
        'Key specifications',
        'Performance considerations',
        'Comfort and road feel',
        'Value and buying considerations',
      ],
      action: 'Start with your vehicle',
    },
    bilingual: {
      badge: 'EN / ES',
      title: 'Automotive information in English and Spanish.',
      text:
        'Built for U.S. consumers, including the Hispanic automotive audience.',
      action: 'Switch language',
    },
    trust: {
      kicker: 'BUILT FOR BUYERS',
      title: 'Clear information before the purchase.',
      research: 'Research first',
      researchText:
        'Understand sizes, types, features, and key buying factors.',
      discovery: 'Product discovery',
      discoveryText:
        'Explore relevant products and retailers as the platform grows.',
      bilingual: 'Bilingual access',
      bilingualText:
        'Switch between English and Spanish without leaving the experience.',
    },
    disclosure:
      'Llantas Directo USA may earn a commission from qualifying purchases made through selected partner links. This does not affect the price you pay.',
    footer: {
      about: 'About',
      privacy: 'Privacy',
      terms: 'Terms',
      contact: 'Contact',
      copyright: '© 2026 Llantas Directo USA. All rights reserved.',
    },
    market: 'U.S. Market',
    languageLabel: 'English / Español',
    principle: 'Research First',
    sizeHelp:
      'Search directly using the tire size printed on your tire.',
  },

  es: {
    nav: {
      find: 'Buscar llantas',
      compare: 'Comparar',
      brands: 'Marcas',
      guides: 'Guías de compra',
      deals: 'Ofertas',
    },
    hero: {
      eyebrow: 'LLANTAS • RINES • AUTOMOTRIZ',
      title: 'Encuentra las llantas adecuadas para tu vehículo.',
      text:
        'Busca por vehículo o medida de llanta, explora tus opciones y toma una decisión de compra más informada.',
      primary: 'Buscar mis llantas',
      secondary: 'Comparar llantas',
      vehicleTitle: 'Encuentra llantas para tu vehículo',
      vehicleText:
        'Comienza con tu vehículo para descubrir la medida y las opciones adecuadas.',
      year: 'Año',
      make: 'Marca',
      model: 'Modelo',
      trim: 'Versión',
      select: 'Seleccionar',
      search: 'Buscar llantas',
      sizeTitle: '¿Ya conoces la medida?',
      sizePlaceholder: 'Ejemplo: 225/65R17',
      sizeButton: 'Buscar medida',
      guideLabel: '¿NO SABES QUÉ NECESITAS?',
      guideTitle: 'Infórmate antes de comprar.',
      guideButton: 'Explorar guías de compra',
    },
    explore: {
      kicker: 'EXPLORA',
      title: 'Compra mejor. Investiga primero.',
      text:
        'Información automotriz útil para ayudar a conductores en EE. UU. a entender sus opciones antes de comprar.',
      cards: [
        {
          title: 'Buscar llantas',
          text:
            'Busca por vehículo o medida y encuentra opciones que se ajusten a tus necesidades.',
          action: 'Buscar llantas',
        },
        {
          title: 'Comparar llantas',
          text:
            'Evalúa especificaciones, características y factores importantes de compra.',
          action: 'Comparar llantas',
        },
        {
          title: 'Guías de compra',
          text:
            'Aprende sobre tipos, medidas, índices, mantenimiento y mucho más.',
          action: 'Leer guías',
        },
      ],
    },
    guides: {
      kicker: 'GUÍAS DE COMPRA',
      title: 'Infórmate antes de comprar.',
      text:
        'Guías prácticas sobre las preguntas que los conductores suelen tener antes de elegir llantas y productos automotrices.',
      items: [
        {
          title: 'Cómo entender las medidas',
          text:
            'Aprende qué significan los números y letras que aparecen en una llanta y cómo ayudan a determinar el ajuste.',
        },
        {
          title: 'All-Season vs. Performance',
          text:
            'Conoce las diferencias en manejo, comodidad, capacidad ante el clima y uso cotidiano.',
        },
        {
          title: 'Cómo elegir tus llantas',
          text:
            'Factores importantes según condiciones de manejo, tipo de vehículo, kilometraje, comodidad y presupuesto.',
        },
        {
          title: 'Conceptos básicos de mantenimiento',
          text:
            'Información sobre presión, profundidad de la banda, rotación, alineación y otros cuidados.',
        },
      ] as Guide[],
    },
    brands: {
      kicker: 'MARCAS DE LLANTAS',
      title: 'Explora marcas de llantas.',
      text:
        'Investiga categorías y líneas de productos mientras nuestro catálogo y las herramientas de comparación continúan creciendo.',
      items: [
        {
          name: 'Michelin',
          description:
            'Explora categorías de llantas para pasajeros, SUV, camionetas y desempeño.',
        },
        {
          name: 'Goodyear',
          description:
            'Explora opciones para uso diario, turismo, SUV, camionetas y desempeño.',
        },
        {
          name: 'Bridgestone',
          description:
            'Explora categorías de turismo, desempeño, camionetas y all-season.',
        },
        {
          name: 'Continental',
          description:
            'Explora categorías para pasajeros, desempeño, turismo y SUV.',
        },
        {
          name: 'Pirelli',
          description:
            'Explora categorías de desempeño, premium, SUV y pasajeros.',
        },
        {
          name: 'BFGoodrich',
          description:
            'Explora categorías para camionetas, SUV, all-terrain y desempeño.',
        },
      ] as Brand[],
    },
    deals: {
      kicker: 'OFERTAS',
      title: 'Las ofertas de llantas vienen en camino.',
      text:
        'Estamos preparando una sección dedicada para que los compradores descubran ofertas relevantes de distribuidores y socios participantes.',
      badge: 'PRÓXIMAMENTE',
      button: 'Explorar llantas',
    },
    compare: {
      kicker: 'COMPARAR',
      title: 'Compara las llantas que estás considerando.',
      text:
        'Nuestra experiencia de comparación facilitará revisar especificaciones, características, valor y otros factores de compra lado a lado.',
      points: [
        'Medida y compatibilidad',
        'Especificaciones principales',
        'Características de desempeño',
        'Comodidad y sensación de manejo',
        'Valor y consideraciones de compra',
      ],
      action: 'Comenzar con mi vehículo',
    },
    bilingual: {
      badge: 'ES / EN',
      title: 'Información automotriz en español e inglés.',
      text:
        'Diseñado para consumidores en EE. UU., incluyendo la audiencia hispana.',
      action: 'Cambiar idioma',
    },
    trust: {
      kicker: 'DISEÑADO PARA COMPRADORES',
      title: 'Información clara antes de comprar.',
      research: 'Investiga primero',
      researchText:
        'Entiende medidas, tipos, características y factores clave de compra.',
      discovery: 'Descubrimiento de productos',
      discoveryText:
        'Explora productos y distribuidores relevantes a medida que crece la plataforma.',
      bilingual: 'Acceso bilingüe',
      bilingualText:
        'Cambia entre inglés y español sin salir de la experiencia.',
    },
    disclosure:
      'Llantas Directo USA puede recibir una comisión por compras calificadas mediante determinados enlaces de socios. Esto no afecta el precio que pagas.',
    footer: {
      about: 'Nosotros',
      privacy: 'Privacidad',
      terms: 'Términos',
      contact: 'Contacto',
      copyright: '© 2026 Llantas Directo USA. Todos los derechos reservados.',
    },
    market: 'Mercado de EE. UU.',
    languageLabel: 'Español / English',
    principle: 'Investiga primero',
    sizeHelp:
      'Busca directamente usando la medida indicada en tu llanta.',
  },
}

function App() {
  const [language, setLanguage] = useState<Language>('en')

  const [vehicle, setVehicle] = useState<VehicleState>({
    year: '',
    make: '',
    model: '',
    trim: '',
  })

  const [tireSize, setTireSize] = useState('')

  const t = content[language]

  const toggleLanguage = () => {
    setLanguage((current) => (current === 'en' ? 'es' : 'en'))
  }

  const handleVehicleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    console.log('Vehicle search:', vehicle)
  }

  const handleSizeSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    console.log('Tire size search:', tireSize)
  }

  const vehicleFields: Array<{
    key: keyof VehicleState
    label: string
  }> = [
    { key: 'year', label: t.hero.year },
    { key: 'make', label: t.hero.make },
    { key: 'model', label: t.hero.model },
    { key: 'trim', label: t.hero.trim },
  ]

  return (
    <div className="app">
      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="/" aria-label="Llantas Directo USA home">
            <span className="brand-mark" aria-hidden="true">
              LD
            </span>

            <span className="brand-text">
              <strong>Llantas Directo</strong>
              <span>USA</span>
            </span>
          </a>

          <nav className="main-nav" aria-label="Primary navigation">
            <a href="#find">{t.nav.find}</a>
            <a href="#compare">{t.nav.compare}</a>
            <a href="#brands">{t.nav.brands}</a>
            <a href="#guides">{t.nav.guides}</a>
            <a href="#deals">{t.nav.deals}</a>
          </nav>

          <button
            type="button"
            className="language-switcher"
            onClick={toggleLanguage}
            aria-label="Change language"
          >
            {language === 'en' ? 'ES' : 'EN'}
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="find">
          <div className="container hero-grid">
            <div className="hero-copy">
              <span className="eyebrow">{t.hero.eyebrow}</span>

              <h1>{t.hero.title}</h1>

              <p className="hero-text">{t.hero.text}</p>

              <div className="hero-actions">
                <a className="button button-primary" href="#vehicle-search">
                  {t.hero.primary}
                </a>

                <a className="button button-secondary" href="#compare">
                  {t.hero.secondary}
                </a>
              </div>

              <div className="hero-meta">
                <span>🇺🇸 {t.market}</span>
                <span>•</span>
                <span>{t.languageLabel}</span>
                <span>•</span>
                <span>{t.principle}</span>
              </div>
            </div>

            <div className="hero-visual">
              <div className="hero-orbit hero-orbit-one" />
              <div className="hero-orbit hero-orbit-two" />

              <div className="hero-wheel" aria-hidden="true">
                <div className="wheel-tire" />

                <div className="wheel-rim">
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
              </div>

              <div className="floating-card floating-card-top">
                <span className="floating-label">
                  {t.hero.guideLabel}
                </span>

                <strong>{t.hero.guideTitle}</strong>

                <a href="#guides">{t.hero.guideButton} →</a>
              </div>

              <div className="floating-card floating-card-bottom">
                <span className="floating-label">COMPARE</span>
                <strong>{t.hero.secondary}</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="finder-section" id="vehicle-search">
          <div className="container">
            <div className="finder-panel">
              <div className="finder-heading">
                <span className="section-kicker">FIND</span>

                <h2>{t.hero.vehicleTitle}</h2>

                <p>{t.hero.vehicleText}</p>
              </div>

              <form className="vehicle-form" onSubmit={handleVehicleSearch}>
                {vehicleFields.map((field) => (
                  <label className="finder-field" key={field.key}>
                    <span>{field.label}</span>

                    <select
                      value={vehicle[field.key]}
                      onChange={(event) =>
                        setVehicle((current) => ({
                          ...current,
                          [field.key]: event.target.value,
                        }))
                      }
                    >
                      <option value="">{t.hero.select}</option>
                      <option value="sample">{t.hero.select}</option>
                    </select>
                  </label>
                ))}

                <button
                  type="submit"
                  className="button button-primary finder-button"
                >
                  {t.hero.search}
                </button>
              </form>

              <div className="size-search">
                <div>
                  <span className="size-search-title">
                    {t.hero.sizeTitle}
                  </span>

                  <span className="size-search-text">{t.sizeHelp}</span>
                </div>

                <form className="size-form" onSubmit={handleSizeSearch}>
                  <input
                    type="text"
                    value={tireSize}
                    onChange={(event) => setTireSize(event.target.value)}
                    placeholder={t.hero.sizePlaceholder}
                    aria-label={t.hero.sizeTitle}
                  />

                  <button type="submit" className="button button-dark">
                    {t.hero.sizeButton}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>

        <section className="content-section" id="compare">
          <div className="container">
            <div className="section-heading">
              <span className="section-kicker">{t.compare.kicker}</span>
              <h2>{t.compare.title}</h2>
              <p>{t.compare.text}</p>
            </div>

            <div className="compare-layout">
              <div className="compare-card">
                <div className="compare-card-header">
                  <span>COMPARE</span>
                  <span>VS</span>
                  <span>COMPARE</span>
                </div>

                <div className="compare-placeholder">
                  <strong>
                    {language === 'en'
                      ? 'Your comparison workspace'
                      : 'Tu espacio de comparación'}
                  </strong>

                  <span>
                    {language === 'en'
                      ? 'Product-level comparison tools will be connected here as the catalog grows.'
                      : 'Aquí conectaremos las herramientas de comparación de productos a medida que crezca el catálogo.'}
                  </span>
                </div>
              </div>

              <div className="compare-points">
                {t.compare.points.map((point) => (
                  <div key={point} className="compare-point">
                    <span aria-hidden="true">✓</span>
                    <span>{point}</span>
                  </div>
                ))}

                <a
                  className="button button-primary"
                  href="#vehicle-search"
                >
                  {t.compare.action}
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="content-section" id="brands">
          <div className="container">
            <div className="section-heading">
              <span className="section-kicker">{t.brands.kicker}</span>
              <h2>{t.brands.title}</h2>
              <p>{t.brands.text}</p>
            </div>

            <div className="brand-grid">
              {t.brands.items.map((brand) => (
                <article className="brand-card" key={brand.name}>
                  <div className="brand-card-mark" aria-hidden="true">
                    {brand.name.charAt(0)}
                  </div>

                  <div>
                    <h3>{brand.name}</h3>
                    <p>{brand.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section" id="guides">
          <div className="container">
            <div className="section-heading">
              <span className="section-kicker">{t.guides.kicker}</span>
              <h2>{t.guides.title}</h2>
              <p>{t.guides.text}</p>
            </div>

            <div className="guide-grid">
              {t.guides.items.map((guide) => (
                <article className="guide-card" key={guide.title}>
                  <span className="guide-card-line" aria-hidden="true" />
                  <h3>{guide.title}</h3>
                  <p>{guide.text}</p>
                  <a href="#vehicle-search">
                    {language === 'en' ? 'Learn more' : 'Saber más'} →
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section deals-section" id="deals">
          <div className="container">
            <div className="deals-panel">
              <div>
                <span className="section-kicker">{t.deals.kicker}</span>

                <h2>{t.deals.title}</h2>

                <p>{t.deals.text}</p>
              </div>

              <div className="deals-side">
                <span className="deals-badge">{t.deals.badge}</span>

                <a
                  className="button button-light"
                  href="#vehicle-search"
                >
                  {t.deals.button}
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="bilingual-section">
          <div className="container">
            <div className="bilingual-panel">
              <div>
                <span className="language-badge">{t.bilingual.badge}</span>

                <h2>{t.bilingual.title}</h2>

                <p>{t.bilingual.text}</p>
              </div>

              <button
                type="button"
                className="button button-light"
                onClick={toggleLanguage}
              >
                {t.bilingual.action}
              </button>
            </div>
          </div>
        </section>

        <section className="trust-section">
          <div className="container trust-grid">
            <div>
              <span className="section-kicker">{t.trust.kicker}</span>

              <h2>{t.trust.title}</h2>
            </div>

            <div className="trust-list">
              <div>
                <strong>{t.trust.research}</strong>
                <span>{t.trust.researchText}</span>
              </div>

              <div>
                <strong>{t.trust.discovery}</strong>
                <span>{t.trust.discoveryText}</span>
              </div>

              <div>
                <strong>{t.trust.bilingual}</strong>
                <span>{t.trust.bilingualText}</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div>
            <a
              className="brand footer-brand"
              href="/"
              aria-label="Llantas Directo USA home"
            >
              <span className="brand-mark" aria-hidden="true">
                LD
              </span>

              <span className="brand-text">
                <strong>Llantas Directo</strong>
                <span>USA</span>
              </span>
            </a>

            <p className="footer-disclosure">{t.disclosure}</p>
          </div>

          <div className="footer-links">
            <a href="#find">{t.footer.about}</a>
            <a href="#find">{t.footer.privacy}</a>
            <a href="#find">{t.footer.terms}</a>
            <a href="#find">{t.footer.contact}</a>
          </div>
        </div>

        <div className="container footer-bottom">
          <span>{t.footer.copyright}</span>
          <span>Llantas Directo USA</span>
        </div>
      </footer>
    </div>
  )
}

export default App
