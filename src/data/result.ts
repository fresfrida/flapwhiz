export type DataErrorKind = 'not-configured' | 'offline' | 'auth' | 'rejected' | 'network'

export interface DataError {
  kind: DataErrorKind
  message: string
}

export type DataResult<T> = { ok: true; value: T } | { ok: false; error: DataError }

export function fail(kind: DataErrorKind, message: string): { ok: false; error: DataError } {
  return { ok: false, error: { kind, message } }
}
