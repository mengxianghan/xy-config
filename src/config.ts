import type { Path, PathValue } from './types'

class Config<T = Record<string, any>> {
  #config: T

  constructor(config: T) {
    this.#config = config
  }

  get<K extends Path<T>>(key: K): PathValue<T, K> | undefined {
    const keys = key.split('.')
    let result: any = this.#config

    for (const key of keys) {
      if (result && typeof result === 'object' && key in result) {
        result = result[key as keyof typeof result]
      }
      else {
        return undefined
      }
    }

    return result
  }

  isEqual<K extends Path<T>>(key: K, value: any): boolean {
    return this.get(key) === value
  }

  includes<K extends Path<T>>(key: K, value: any): boolean {
    return value.includes(this.get(key))
  }
}

export function createConfig<T extends Record<string, any>>(config: T): Config<T> {
  return new Config(config)
}
