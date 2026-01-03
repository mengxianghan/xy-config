export type PathImpl<T, K extends keyof T> = K extends string
  ? T[K] extends Record<string, any>
    ? T[K] extends Array<any>
      ? `${K}`
      : `${K}` | `${K}.${Path<T[K]>}`
    : `${K}`
  : never

export type Path<T> = T extends Record<string, any> ? {
  [K in keyof T]: PathImpl<T, K>
}[keyof T] : never

export type PathValue<T, P extends Path<T>>
  = P extends `${infer K}.${infer Rest}`
    ? K extends keyof T
      ? Rest extends Path<T[K]>
        ? PathValue<T[K], Rest>
        : never
      : never
    : P extends keyof T
      ? T[P]
      : never
