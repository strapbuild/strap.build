import { type ChangeEvent, type Dispatch, type FormEvent, type RefObject, useCallback, useEffect, useReducer, useRef } from 'react';
import { browserInquiryDraftStorage, clearInquiryDraft, readInquiryDraft, saveInquiryDraft } from '@/lib/inquiry-form/inquiry-draft';
import {
  createInquiryFormState,
  INQUIRY_SLOW_LINE_AFTER_MS,
  type InquiryFormAction,
  type InquiryFormFocusRequest,
  inquiryFormReducer,
  type InquiryFormState,
  type InquiryTextFieldName,
} from '@/lib/inquiry-form/inquiry-form-state';
import { browserSendInquiryDependencies, type InquirySendResult, sendInquiry } from '@/lib/inquiry-form/send-inquiry';
import { isInquiryOriginCode } from '@/lib/inquiry-form/validate-inquiry';
import { scrollToTopEdge } from '@/lib/scroll/scroll-to-top-edge';

export type InquiryFieldControl = HTMLInputElement | HTMLTextAreaElement;

export type InquiryFormRefs = {
  form: RefObject<HTMLFormElement>;
  name: RefObject<HTMLInputElement>;
  contact: RefObject<HTMLInputElement>;
  message: RefObject<HTMLTextAreaElement>;
  sentHeading: RefObject<HTMLHeadingElement>;
};

export type InquiryFormHandlers = {
  onTextFieldChange: (field: InquiryTextFieldName) => (event: ChangeEvent<InquiryFieldControl>) => void;
  onOriginChange: (event: ChangeEvent<HTMLSelectElement>) => void;
  onWebsiteChange: (event: ChangeEvent<HTMLInputElement>) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

export type InquiryFormController = { state: InquiryFormState; refs: InquiryFormRefs; handlers: InquiryFormHandlers };

/** Focuses without the browser's own jump, then brings `scrollTarget` to the top edge below the bar offset. */
function focusAndReveal(element: HTMLElement, scrollTarget: HTMLElement): void {
  element.focus({ preventScroll: true });
  scrollToTopEdge(scrollTarget);
}

function performFocusRequest(request: InquiryFormFocusRequest, refs: InquiryFormRefs): void {
  if (request.target === 'sent-heading') {
    const heading: HTMLHeadingElement | null = refs.sentHeading.current;
    if (heading !== null) focusAndReveal(heading, heading);
    return;
  }
  if (request.target === 'field') {
    const control: InquiryFieldControl | null = refs[request.field].current;
    if (control !== null) focusAndReveal(control, control.labels?.[0] ?? control);
    return;
  }
  // After a failed or refused send, focus stays where it was; it returns to the button only when the
  // disabled fields dropped it (a send started with Enter in a field).
  const active: Element | null = document.activeElement;
  if (active !== null && active !== document.body) return;
  refs.form.current?.querySelector<HTMLButtonElement>('button[type="submit"]')?.focus({ preventScroll: true });
}

function useDraftKeeping(state: InquiryFormState, dispatch: Dispatch<InquiryFormAction>): void {
  useEffect((): void => {
    dispatch({ type: 'mounted', draft: readInquiryDraft(browserInquiryDraftStorage()) });
  }, [dispatch]);

  const { mounted, phase, values } = state;
  useEffect((): void => {
    if (!mounted) return;
    if (phase === 'sent') clearInquiryDraft(browserInquiryDraftStorage());
    else saveInquiryDraft(browserInquiryDraftStorage(), values);
  }, [mounted, phase, values]);
}

function useSending(state: InquiryFormState, dispatch: Dispatch<InquiryFormAction>): void {
  const { send, phase } = state;
  useEffect((): (() => void) | undefined => {
    if (send === null) return undefined;
    const controller: AbortController = new AbortController();
    void sendInquiry(
      { body: send.body, firstKeystrokeAt: send.firstKeystrokeAt, signal: controller.signal },
      browserSendInquiryDependencies(),
    ).then((result: InquirySendResult): void => {
      if (!controller.signal.aborted) dispatch({ type: 'send-finished', sendId: send.id, result });
    });
    return (): void => controller.abort();
  }, [send, dispatch]);

  const sendingId: number | null = phase === 'sending' && send !== null ? send.id : null;
  useEffect((): (() => void) | undefined => {
    if (sendingId === null) return undefined;
    const timer: number = window.setTimeout((): void => dispatch({ type: 'slow-line-due', sendId: sendingId }), INQUIRY_SLOW_LINE_AFTER_MS);
    return (): void => window.clearTimeout(timer);
  }, [sendingId, dispatch]);
}

/** State, refs and handlers of the inquiry form; every rule lives in the reducer, every effect here. */
export function useInquiryForm(): InquiryFormController {
  const [state, dispatch] = useReducer(inquiryFormReducer, undefined, createInquiryFormState);
  const refs: InquiryFormRefs = {
    form: useRef<HTMLFormElement>(null),
    name: useRef<HTMLInputElement>(null),
    contact: useRef<HTMLInputElement>(null),
    message: useRef<HTMLTextAreaElement>(null),
    sentHeading: useRef<HTMLHeadingElement>(null),
  };
  const refsRef = useRef<InquiryFormRefs>(refs);

  useDraftKeeping(state, dispatch);
  useSending(state, dispatch);

  const { focusRequest } = state;
  useEffect((): void => {
    if (focusRequest !== null) performFocusRequest(focusRequest, refsRef.current);
  }, [focusRequest]);

  const onTextFieldChange = useCallback(
    (field: InquiryTextFieldName) =>
      (event: ChangeEvent<InquiryFieldControl>): void =>
        dispatch({ type: 'text-field-edited', field, value: event.target.value, now: Date.now() }),
    [],
  );
  const onOriginChange = useCallback((event: ChangeEvent<HTMLSelectElement>): void => {
    const origin: string = event.target.value;
    if (isInquiryOriginCode(origin)) dispatch({ type: 'origin-chosen', origin, now: Date.now() });
  }, []);
  const onWebsiteChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>): void => dispatch({ type: 'website-edited', value: event.target.value, now: Date.now() }),
    [],
  );
  const onSubmit = useCallback((event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    dispatch({ type: 'send-pressed', freshMark: crypto.randomUUID() });
  }, []);

  return { state, refs, handlers: { onTextFieldChange, onOriginChange, onWebsiteChange, onSubmit } };
}
