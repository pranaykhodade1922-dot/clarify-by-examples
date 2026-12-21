import { readdirSync } from 'node:fs'
import { join } from 'node:path'
import { readDecision } from './decision.mjs'

function validate(args) {
  if (args.length !== 1 || !args[0]) {
    console.error('Usage: node validate-decisions.mjs <directory>')
    return 2
  }
  const [dir] = args
  let names
  try {
    names = readdirSync(dir, {withFileTypes:true})
      .filter(entry => entry.isFile() && entry.name.endsWith('.json'))
      .map(entry => entry.name)
      .sort()
  } catch {
    console.error('Cannot read decision directory')
    return 2
  }
  if (!names.length) {
    console.error('No regular .json files found')
    return 1
  }

  const seen = new Map()
  let failures = 0
  for (const name of names) {
    const file = JSON.stringify(name)
    try {
      const {id} = readDecision(join(dir,name))
      if (seen.has(id)) {
        console.error(file + ': duplicate decision ID (first in ' + seen.get(id) + ')')
        failures++
      } else {
        seen.set(id,file)
      }
    } catch (error) {
      // Parser messages can include excerpts of the submitted JSON.
      const reason = error instanceof SyntaxError ? 'malformed JSON'
        : error.code ? 'unreadable file' : 'invalid decision'
      console.error(file + ': ' + reason)
      failures++
    }
  }
  if (failures) return 1
  console.log('Validated ' + names.length + ' decision files')
  return 0
}

process.exitCode = validate(process.argv.slice(2))
