import { regression } from '../scripts/regression.mjs'
import { contactIds } from './contacts.mjs'

regression(new URL('./contacts.json', import.meta.url), contactIds)
