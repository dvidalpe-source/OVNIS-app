import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Search, MapPin, PlayCircle, Star, BookOpen, Rocket, Alien, ShieldQuestion, ExternalLink, Filter } from 'lucide-react';
import './styles.css';
import { cases, ufoTypes, alienTypes, timeline } from './ovniData.js';

const navItems = [
  { id: 'inicio', label: 'Inicio', icon: Rocket },
  { id: 'historia', label: 'Historia', icon: BookOpen },
  { id: 'ovnis', label: 'Tipos de OVNIS', icon: ShieldQuestion },
  { id: 'extraterrestres', label: 'Extraterrestres', icon: Alien },
  { id: 'casos', label: 'Casos peruanos', icon: MapPin }
];

function App() {
  const [section, setSection] = useState('inicio');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Todos');
  const [selectedCase, setSelectedCase] = useState(cases[0]);

  const categories = ['Todos', ...Array.from(new Set(cases.map(item => item.category)))];

  const filteredCases = useMemo(() => {
    return cases.filter(item => {
      const matchesCategory = category === 'Todos' || item.category === category;
      const text = `${item.title} ${item.location} ${item.summary} ${item.tags.join(' ')}`.toLowerCase();
      return matchesCategory && text.includes(query.toLowerCase());
    });
  }, [query, category]);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">AP</div>
          <div>
            <h1>Archivo OVNI Perú</h1>
            <p>Historia, casos y mapa del misterio</p>
          </div>
        </div>

        <nav>
          {navItems.map(item => {
            const Icon = item.icon;
            return (
              <button key={item.id} className={section === item.id ? 'active' : ''} onClick={() => setSection(item.id)}>
                <Icon size={18} />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-card">
          <p className="eyebrow">MVP</p>
          <strong>Diseñado para GitHub Pages</strong>
          <span>React + Vite + datos editables en un solo archivo.</span>
        </div>
      </aside>

      <main>
        {section === 'inicio' && <Home setSection={setSection} />}
        {section === 'historia' && <Timeline />}
        {section === 'ovnis' && <TypeGrid title="Tipos de OVNIS" items={ufoTypes} />}
        {section === 'extraterrestres' && <TypeGrid title="Tipos de extraterrestres" items={alienTypes} disclaimer="Clasificación cultural y ufológica: no se presenta como evidencia científica." />}
        {section === 'casos' && (
          <Cases
            query={query}
            setQuery={setQuery}
            category={category}
            setCategory={setCategory}
            categories={categories}
            cases={filteredCases}
            selectedCase={selectedCase}
            setSelectedCase={setSelectedCase}
          />
        )}
      </main>
    </div>
  );
}

function Home({ setSection }) {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="eyebrow">Enciclopedia interactiva</p>
        <h2>Explora los casos OVNI más emblemáticos del Perú</h2>
        <p>
          Una app para contar la historia moderna del fenómeno OVNI, clasificar avistamientos, explicar arquetipos extraterrestres
          y ordenar los casos peruanos con fuentes, videos y ubicación.
        </p>
        <div className="hero-actions">
          <button onClick={() => setSection('casos')} className="primary">Ver casos peruanos</button>
          <button onClick={() => setSection('historia')} className="secondary">Comenzar por la historia</button>
        </div>
      </div>
      <div className="hero-panel">
        <div className="planet"></div>
        <h3>Modo investigador</h3>
        <p>Evalúa cada caso por testimonio, evidencia audiovisual, fuentes públicas y posibles explicaciones.</p>
        <div className="stats">
          <span><strong>{cases.length}</strong> casos iniciales</span>
          <span><strong>5</strong> niveles de evidencia</span>
          <span><strong>Mapa</strong> por regiones</span>
        </div>
      </div>
    </section>
  );
}

function Timeline() {
  return (
    <section>
      <SectionHeader eyebrow="Línea de tiempo" title="Historia moderna de los OVNIS" description="Una lectura breve para contextualizar el fenómeno antes de entrar a los casos peruanos." />
      <div className="timeline">
        {timeline.map(item => (
          <article className="timeline-item" key={item.year}>
            <span>{item.year}</span>
            <div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function TypeGrid({ title, items, disclaimer }) {
  return (
    <section>
      <SectionHeader eyebrow="Clasificación" title={title} description={disclaimer || 'Categorías útiles para ordenar relatos, videos, testimonios y casos históricos.'} />
      <div className="grid three">
        {items.map(item => (
          <article className="card type-card" key={item.name}>
            <div className="type-icon">{item.symbol}</div>
            <h3>{item.name}</h3>
            <p>{item.description}</p>
            <span className="tag">{item.frequency}</span>
          </article>
        ))}
      </div>
    </section>
  );
}

function Cases({ query, setQuery, category, setCategory, categories, cases, selectedCase, setSelectedCase }) {
  return (
    <section>
      <SectionHeader eyebrow="Archivo peruano" title="Casos OVNI del Perú" description="Busca por región, tipo de caso o palabra clave. Cada ficha puede crecer con fuentes, videos, fotos y testimonios." />

      <div className="toolbar">
        <div className="search-box">
          <Search size={18} />
          <input value={query} onChange={event => setQuery(event.target.value)} placeholder="Buscar: La Joya, Chilca, piloto, luces..." />
        </div>
        <div className="filter-box">
          <Filter size={18} />
          <select value={category} onChange={event => setCategory(event.target.value)}>
            {categories.map(item => <option key={item}>{item}</option>)}
          </select>
        </div>
      </div>

      <div className="case-layout">
        <div className="case-list">
          {cases.map(item => (
            <button key={item.id} className={selectedCase.id === item.id ? 'case-item selected' : 'case-item'} onClick={() => setSelectedCase(item)}>
              <span className="case-title">{item.title}</span>
              <span>{item.location}</span>
              <small>{item.category}</small>
            </button>
          ))}
        </div>
        <CaseDetail item={selectedCase} />
      </div>
    </section>
  );
}

function CaseDetail({ item }) {
  return (
    <article className="case-detail">
      <div className="case-hero">
        <div>
          <p className="eyebrow">{item.year} · {item.category}</p>
          <h3>{item.title}</h3>
          <p>{item.location}</p>
        </div>
        <EvidenceBadge level={item.evidenceLevel} />
      </div>
      <p className="summary">{item.summary}</p>

      <div className="detail-grid">
        <InfoBlock title="Tipo de OVNI" value={item.ufoType} />
        <InfoBlock title="Tipo de encuentro" value={item.encounterType} />
        <InfoBlock title="Estado" value={item.status} />
        <InfoBlock title="Coordenadas" value={item.coordinates} />
      </div>

      <h4>Posibles explicaciones</h4>
      <ul className="clean-list">
        {item.explanations.map(text => <li key={text}>{text}</li>)}
      </ul>

      <h4>Fuentes y videos</h4>
      <div className="links">
        {item.links.map(link => (
          <a key={link.url} href={link.url} target="_blank" rel="noreferrer">
            {link.type === 'video' ? <PlayCircle size={18} /> : <ExternalLink size={18} />}
            {link.label}
          </a>
        ))}
      </div>

      <div className="tags">
        {item.tags.map(tag => <span key={tag}>{tag}</span>)}
      </div>
    </article>
  );
}

function EvidenceBadge({ level }) {
  return (
    <div className="evidence">
      <Star size={16} />
      <span>Nivel {level}/5</span>
    </div>
  );
}

function InfoBlock({ title, value }) {
  return (
    <div className="info-block">
      <span>{title}</span>
      <strong>{value}</strong>
    </div>
  );
}

function SectionHeader({ eyebrow, title, description }) {
  return (
    <header className="section-header">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      <p>{description}</p>
    </header>
  );
}

createRoot(document.getElementById('root')).render(<App />);
