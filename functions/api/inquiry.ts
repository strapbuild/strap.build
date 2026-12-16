/**
 * Pages Function serving `/api/inquiry`: hands the request and the settings to the inquiry handler.
 */
import {
  handleInquiryRequest,
  type InquiryEndpointEnv,
  type InquiryHandlerDependencies,
} from '../../src/lib/inquiry-endpoint/handle-inquiry-request';
import { createInquiryMailSender } from '../../src/lib/inquiry-endpoint/send-inquiry-mail';

/** The members of the Pages Function context this adapter reads. */
type InquiryFunctionContext = { request: Request; env: InquiryEndpointEnv };

const dependencies: InquiryHandlerDependencies = {
  sendMail: createInquiryMailSender((url: string, init: RequestInit): Promise<Response> => fetch(url, init)),
  now: (): number => Date.now(),
  sleep: (milliseconds: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, milliseconds)),
  // eslint-disable-next-line no-console -- the one structured log line of each request
  log: (line: string): void => console.log(line),
};

export function onRequestPost(context: InquiryFunctionContext): Promise<Response> {
  return handleInquiryRequest(context.request, context.env, dependencies);
}

/** Every other method; the handler answers 405 with `Allow: POST`. */
export function onRequest(context: InquiryFunctionContext): Promise<Response> {
  return handleInquiryRequest(context.request, context.env, dependencies);
}
