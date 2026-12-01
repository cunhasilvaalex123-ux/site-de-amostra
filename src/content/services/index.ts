import { topografia } from './topografia'
import { agrimensura } from './agrimensura'
import { arquitetura } from './arquitetura'
import { outros } from './outros'
import { naoSei } from './nao-sei'

/** Registry — add a new service by creating its definition file and listing it here. */
export const services = [topografia, agrimensura, arquitetura, outros]
export const guidance = naoSei
export const allServices = [...services, naoSei]
export const findService = (slug?: string) => allServices.find((s) => s.slug === slug)
