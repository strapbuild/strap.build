/**
 * Screen states of the inquiry form and the moves between them, as a pure reducer.
 * Side effects (sending, storage, timers, focus) live in the component; this file only says what they should do.
 */
import { type InquiryRequestBody } from './inquiry-endpoint-contract';
import { type InquirySendResult } from './send-inquiry';
import {
  countInquiryCharacters,
  INQUIRY_MESSAGE_COUNTER_THRESHOLD,
  INQUIRY_PLATFORM_ORIGIN_CODES,
  type InquiryFieldErrors,
  type InquiryFieldsInput,
  type InquiryOriginCode,
  isInquiryMessageOverLimit,
  type NormalisedInquiry,
  validateInquiry,
} from './validate-inquiry';

/** `editing` covers both plain editing and the checking state (field errors shown). */
export type InquiryFormPhase = 'editing' | 'sending' | 'sent' | 'failed' | 'refused';

export type InquiryTextFieldName = 'name' | 'contact' | 'message';

export type InquiryPlatformOrigin = 'wishket' | 'kmong';

/** Fields that can be in error, in form order; the first one in error receives focus. */
export const INQUIRY_CHECKED_FIELD_ORDER: readonly InquiryTextFieldName[] = ['name', 'contact', 'message'];

/** After this long in the sending state the slow line shows. */
export const INQUIRY_SLOW_LINE_AFTER_MS = 8000;

export type InquiryFormFocusTarget =
  { target: 'field'; field: InquiryTextFieldName } | { target: 'sent-heading' } | { target: 'send-button' };

/** A focus move the component performs once; `id` tells two equal requests apart. */
export type InquiryFormFocusRequest = InquiryFormFocusTarget & { id: number };

/** What the always-present polite live region should say; the component turns it into text. */
export type InquiryFormAnnouncement =
  | { kind: 'platform-notice'; origin: InquiryPlatformOrigin }
  | { kind: 'counter'; count: number }
  | { kind: 'message-over-limit'; count: number }
  | null;

export type InquiryFormSend = {
  id: number;
  inquiry: NormalisedInquiry;
  body: InquiryRequestBody;
  /** Epoch milliseconds of the first edit in the form, for the three-second wait; null when nothing was typed. */
  firstKeystrokeAt: number | null;
};

export type InquiryFormState = {
  /** False until the browser has run the form's script; before that the form renders disabled. */
  mounted: boolean;
  phase: InquiryFormPhase;
  values: InquiryFieldsInput;
  /** The hidden field; never kept in the draft. */
  website: string;
  fieldErrors: InquiryFieldErrors;
  /** Send mark of the current filled form; null until the first send and again after any edit following a send. */
  mark: string | null;
  firstKeystrokeAt: number | null;
  sendCount: number;
  send: InquiryFormSend | null;
  slow: boolean;
  sentInquiry: NormalisedInquiry | null;
  focusRequest: InquiryFormFocusRequest | null;
  focusCount: number;
  announcement: InquiryFormAnnouncement;
};

export type InquiryFormAction =
  | { type: 'mounted'; draft: InquiryFieldsInput | null }
  | { type: 'text-field-edited'; field: InquiryTextFieldName; value: string; now: number }
  | { type: 'origin-chosen'; origin: InquiryOriginCode; now: number }
  | { type: 'website-edited'; value: string; now: number }
  | { type: 'send-pressed'; freshMark: string }
  | { type: 'slow-line-due'; sendId: number }
  | { type: 'send-finished'; sendId: number; result: InquirySendResult };

export const EMPTY_INQUIRY_VALUES: InquiryFieldsInput = { name: '', contact: '', message: '', origin: '' };

export function createInquiryFormState(): InquiryFormState {
  return {
    mounted: false,
    phase: 'editing',
    values: EMPTY_INQUIRY_VALUES,
    website: '',
    fieldErrors: {},
    mark: null,
    firstKeystrokeAt: null,
    sendCount: 0,
    send: null,
    slow: false,
    sentInquiry: null,
    focusRequest: null,
    focusCount: 0,
    announcement: null,
  };
}

export function isPlatformOrigin(origin: InquiryOriginCode): origin is InquiryPlatformOrigin {
  return INQUIRY_PLATFORM_ORIGIN_CODES.includes(origin);
}

export function isInquiryMessageCounterShown(message: string): boolean {
  return countInquiryCharacters(message) > INQUIRY_MESSAGE_COUNTER_THRESHOLD;
}

/** The fields are locked before the script has mounted the form and while a send is in flight. */
export function isInquiryFieldsetDisabled(state: InquiryFormState): boolean {
  return !state.mounted || state.phase === 'sending';
}

export type InquirySendButtonLabelKey = 'send' | 'sending' | 'retry';

export function inquirySendButtonLabelKey(phase: InquiryFormPhase): InquirySendButtonLabelKey {
  if (phase === 'sending') return 'sending';
  if (phase === 'failed') return 'retry';
  return 'send';
}

function withoutFieldError(fieldErrors: InquiryFieldErrors, field: InquiryTextFieldName): InquiryFieldErrors {
  if (fieldErrors[field] === undefined) return fieldErrors;
  const { [field]: _cleared, ...rest } = fieldErrors;
  return rest;
}

function firstFieldInError(fieldErrors: InquiryFieldErrors): InquiryTextFieldName | undefined {
  return INQUIRY_CHECKED_FIELD_ORDER.find((field: InquiryTextFieldName): boolean => fieldErrors[field] !== undefined);
}

function withFocusRequest(state: InquiryFormState, target: InquiryFormFocusTarget | null): InquiryFormState {
  if (target === null) return { ...state, focusRequest: null };
  const id: number = state.focusCount + 1;
  return { ...state, focusCount: id, focusRequest: { ...target, id } };
}

function canEdit(state: InquiryFormState): boolean {
  return state.mounted && state.phase !== 'sending' && state.phase !== 'sent';
}

/** Common part of every edit: the first-keystroke time and a new mark for an edited form. */
function edited(state: InquiryFormState, now: number): InquiryFormState {
  return { ...state, firstKeystrokeAt: state.firstKeystrokeAt ?? now, mark: null };
}

function counterAnnouncement(state: InquiryFormState, nextMessage: string): InquiryFormAnnouncement {
  const wasShown: boolean = isInquiryMessageCounterShown(state.values.message);
  const isShown: boolean = isInquiryMessageCounterShown(nextMessage);
  if (!wasShown && isShown) return { kind: 'counter', count: countInquiryCharacters(nextMessage) };
  if (!isShown && state.announcement?.kind === 'counter') return null;
  return state.announcement;
}

/** The over-limit error is said once, when it appears; further characters change only the visible text. */
function messageAnnouncement(state: InquiryFormState, nextMessage: string): InquiryFormAnnouncement {
  const wasOver: boolean = isInquiryMessageOverLimit(state.values.message);
  const isOver: boolean = isInquiryMessageOverLimit(nextMessage);
  if (!wasOver && isOver) return { kind: 'message-over-limit', count: countInquiryCharacters(nextMessage) };
  if (!isOver && state.announcement?.kind === 'message-over-limit') return null;
  return counterAnnouncement(state, nextMessage);
}

/** The over-limit message error stays while the text is too long, not only after a press. */
function withMessageLimitError(fieldErrors: InquiryFieldErrors, message: string): InquiryFieldErrors {
  return isInquiryMessageOverLimit(message) ? { ...fieldErrors, message: 'too-long' } : fieldErrors;
}

function editTextField(state: InquiryFormState, field: InquiryTextFieldName, value: string, now: number): InquiryFormState {
  const cleared: InquiryFieldErrors = withoutFieldError(state.fieldErrors, field);
  if (field !== 'message') return { ...edited(state, now), values: { ...state.values, [field]: value }, fieldErrors: cleared };
  return {
    ...edited(state, now),
    values: { ...state.values, message: value },
    fieldErrors: withMessageLimitError(cleared, value),
    announcement: messageAnnouncement(state, value),
  };
}

function mount(state: InquiryFormState, draft: InquiryFieldsInput | null): InquiryFormState {
  if (state.mounted) return state;
  const values: InquiryFieldsInput = draft ?? state.values;
  const announcement: InquiryFormAnnouncement = isInquiryMessageOverLimit(values.message)
    ? { kind: 'message-over-limit', count: countInquiryCharacters(values.message) }
    : state.announcement;
  return { ...state, mounted: true, values, fieldErrors: withMessageLimitError(state.fieldErrors, values.message), announcement };
}

function chooseOrigin(state: InquiryFormState, origin: InquiryOriginCode, now: number): InquiryFormState {
  const platform: boolean = isPlatformOrigin(origin);
  const fieldErrors: InquiryFieldErrors =
    platform && state.fieldErrors.contact === 'required' ? withoutFieldError(state.fieldErrors, 'contact') : state.fieldErrors;
  const announcement: InquiryFormAnnouncement = isPlatformOrigin(origin)
    ? { kind: 'platform-notice', origin }
    : state.announcement?.kind === 'platform-notice'
      ? null
      : state.announcement;
  return { ...edited(state, now), values: { ...state.values, origin }, fieldErrors, announcement };
}

function pressSend(state: InquiryFormState, freshMark: string): InquiryFormState {
  if (!state.mounted || state.phase === 'sending' || state.phase === 'sent') return state;
  const result = validateInquiry(state.values);
  if (!result.ok) {
    const field: InquiryTextFieldName | undefined = firstFieldInError(result.fieldErrors);
    return withFocusRequest(
      { ...state, phase: 'editing', fieldErrors: result.fieldErrors, slow: false },
      field === undefined ? null : { target: 'field', field },
    );
  }
  const mark: string = state.mark ?? freshMark;
  const { inquiry } = result;
  const id: number = state.sendCount + 1;
  const body: InquiryRequestBody = {
    name: inquiry.name,
    contact: inquiry.contact,
    message: inquiry.message,
    origin: inquiry.origin,
    mark,
    website: state.website,
  };
  return {
    ...state,
    phase: 'sending',
    fieldErrors: {},
    mark,
    sendCount: id,
    send: { id, inquiry, body, firstKeystrokeAt: state.firstKeystrokeAt },
    slow: false,
    focusRequest: null,
  };
}

function finishSend(state: InquiryFormState, sendId: number, result: InquirySendResult): InquiryFormState {
  if (state.phase !== 'sending' || state.send === null || state.send.id !== sendId) return state;
  const settled: InquiryFormState = { ...state, slow: false };
  switch (result.kind) {
    case 'sent':
      return withFocusRequest(
        { ...settled, phase: 'sent', sentInquiry: state.send.inquiry, announcement: null },
        { target: 'sent-heading' },
      );
    case 'invalid': {
      const field: InquiryTextFieldName | undefined = firstFieldInError(result.fieldErrors);
      return withFocusRequest(
        { ...settled, phase: 'editing', fieldErrors: result.fieldErrors },
        field === undefined ? null : { target: 'field', field },
      );
    }
    case 'refused':
      return withFocusRequest({ ...settled, phase: 'refused' }, { target: 'send-button' });
    case 'failed':
      return withFocusRequest({ ...settled, phase: 'failed' }, { target: 'send-button' });
  }
}

export function inquiryFormReducer(state: InquiryFormState, action: InquiryFormAction): InquiryFormState {
  switch (action.type) {
    case 'mounted':
      return mount(state, action.draft);
    case 'text-field-edited':
      return canEdit(state) ? editTextField(state, action.field, action.value, action.now) : state;
    case 'origin-chosen':
      return canEdit(state) ? chooseOrigin(state, action.origin, action.now) : state;
    case 'website-edited':
      return canEdit(state) ? { ...edited(state, action.now), website: action.value } : state;
    case 'send-pressed':
      return pressSend(state, action.freshMark);
    case 'slow-line-due':
      return state.phase === 'sending' && state.send?.id === action.sendId ? { ...state, slow: true } : state;
    case 'send-finished':
      return finishSend(state, action.sendId, action.result);
  }
}
