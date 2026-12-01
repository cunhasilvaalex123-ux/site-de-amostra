import { company, hasEmail, hasWhatsApp } from '../config/company'
import { Link } from '../components/nav/Link'
import s from './Sections.module.css'

export function Footer() {
  return (
    <footer id="contato" data-dest="contato" className={s.footer}>
      <div className={s.footBrand}>
        <p className={`display ${s.footName}`}>{company.name}</p>
        <p className="mono muted">{company.descriptor}</p>
      </div>
      <div className={s.footCol}>
        <p className="mono muted">Contato</p>
        {hasWhatsApp() && (
          <a href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
        )}
        {hasEmail() && <a href={`mailto:${company.email}`}>{company.email}</a>}
        {company.region && <p>{company.region}</p>}
        {!hasWhatsApp() && !hasEmail() && <p className={s.pending}>Canais de contato a configurar</p>}
        <Link to="/servicos">Solicitar orçamento</Link>
      </div>
      <div className={s.footCol}>
        <p className="mono muted">Explorar</p>
        <Link to="/">Experiência</Link>
        <Link to="/servicos">Serviços e orçamentos</Link>
        <Link to="/laboratorio">Laboratório de terreno</Link>
      </div>
      <div className={`${s.footCol} ${s.footNote}`}>
        <p className="mono muted">Sobre as imagens</p>
        <p>Filmes e quadros do projeto (Google Flow). Dados, coordenadas e curvas exibidos nas imagens e esquemas são ilustrativos.</p>
        {company.isPlaceholder && <p className={s.pending}>Versão de desenvolvimento: dados da empresa ainda não configurados.</p>}
        {company.isDemo && <p className={s.pending}>Site de demonstração — conteúdo, serviços e imagens ilustrativos.</p>}
      </div>
    </footer>
  )
}
