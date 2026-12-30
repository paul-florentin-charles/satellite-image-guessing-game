import { promisify } from 'node:util'
import { brotliCompress, constants, gzip } from 'node:zlib'
import type { FastifyReply, FastifyRequest } from 'fastify'

/** Smaller answers fit in one packet anyway. */
const MIN_LENGTH = 1024

/** The usual 11 takes 70 times longer, for a quarter less. */
const BROTLI = { params: { [constants.BROTLI_PARAM_QUALITY]: 4 } }

const withBrotli = promisify(brotliCompress)
const withGzip = promisify(gzip)

/** Names of encodings the browser accepts, without those it refuses. */
const acceptedBy = ({ headers }: FastifyRequest) =>
  String(headers['accept-encoding'] ?? '')
    .split(',')
    .map((encoding) => encoding.trim().toLowerCase())
    .filter((encoding) => !/;\s*q=0(\.0*)?$/.test(encoding))
    .map((encoding) => encoding.replace(/\s*;.*/, ''))

/**
 * An onSend hook. Texts only: images are compressed already, or encrypted.
 * They are the only answers that are not strings here.
 */
export async function compress(
  request: FastifyRequest,
  reply: FastifyReply,
  payload: unknown,
) {
  if (typeof payload !== 'string' || payload.length < MIN_LENGTH) return payload
  reply.header('vary', 'accept-encoding')
  const accepted = acceptedBy(request)
  if (accepted.includes('br')) {
    reply.header('content-encoding', 'br')
    return withBrotli(payload, BROTLI)
  }
  if (accepted.includes('gzip')) {
    reply.header('content-encoding', 'gzip')
    return withGzip(payload)
  }
  return payload
}
