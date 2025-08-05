import React from 'react'
import { Route, Switch } from 'wouter'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import ServicesPage from './pages/ServicesPage'
import BlueprintPage from './pages/BlueprintPage'
import CaseStudiesPage from './pages/CaseStudiesPage'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Switch>
          <Route path="/" component={HomePage} />
          <Route path="/about" component={AboutPage} />
          <Route path="/services" component={ServicesPage} />
          <Route path="/blueprint" component={BlueprintPage} />
          <Route path="/case-studies" component={CaseStudiesPage} />
        </Switch>
      </main>
      <Footer />
    </div>
  )
}

export default App