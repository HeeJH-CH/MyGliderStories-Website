import type { Lang } from '../lib/i18n'
import { en, type Ui } from './en'
import { ms } from './ms'
import { zh } from './zh'

export type { Ui }
export const ui: Record<Lang, Ui> = { en, ms, zh }
