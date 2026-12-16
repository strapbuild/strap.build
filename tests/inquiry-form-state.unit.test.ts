import { describe, expect, it } from 'vitest';
import {
  createInquiryFormState,
  type InquiryFormAction,
  inquiryFormReducer,
  type InquiryFormState,
  inquirySendButtonLabelKey,
  isInquiryFieldsetDisabled,
  isInquiryMessageCounterShown,
} from '../src/lib/inquiry-form/inquiry-form-state';
import { type InquiryFieldsInput } from '../src/lib/inquiry-form/validate-inquiry';

const MARK_A = '0b6f1c1e-6a3e-4b8e-9b55-0d1f8f0a9c11';
const MARK_B = '7c2d9a40-1f7e-4c3b-8a6d-2e5b9f4c8d22';

const FILLED: InquiryFieldsInput = { name: '김민수', contact: 'kim@example.com', message: '앱 만들고 싶어요', origin: '' };

function run(state: InquiryFormState, ...actions: InquiryFormAction[]): InquiryFormState {
  return actions.reduce(inquiryFormReducer, state);
}

function mounted(draft: InquiryFieldsInput | null = null): InquiryFormState {
  return run(createInquiryFormState(), { type: 'mounted', draft });
}

function typed(values: Partial<InquiryFieldsInput>, now: number = 1000): InquiryFormState {
  const entries = Object.entries(values) as [keyof InquiryFieldsInput, string][];
  return entries.reduce((state: InquiryFormState, [field, value]: [keyof InquiryFieldsInput, string]): InquiryFormState => {
    if (field === 'origin') return state;
    return inquiryFormReducer(state, { type: 'text-field-edited', field, value, now });
  }, mounted());
}

function sending(): InquiryFormState {
  return run(typed(FILLED), { type: 'send-pressed', freshMark: MARK_A });
}

describe('inquiryFormReducer', () => {
  it('ignores edits and presses before the script has mounted the form', () => {
    const initial: InquiryFormState = createInquiryFormState();
    expect(run(initial, { type: 'text-field-edited', field: 'name', value: '김', now: 1 })).toBe(initial);
    expect(run(initial, { type: 'send-pressed', freshMark: MARK_A })).toBe(initial);
  });

  it('locks the fields until the script has mounted the form and again while sending', () => {
    expect(isInquiryFieldsetDisabled(createInquiryFormState())).toBe(true);
    expect(isInquiryFieldsetDisabled(mounted())).toBe(false);
    expect(isInquiryFieldsetDisabled(sending())).toBe(true);
    const failed: InquiryFormState = run(sending(), { type: 'send-finished', sendId: 1, result: { kind: 'failed' } });
    expect(isInquiryFieldsetDisabled(failed)).toBe(false);
  });

  it('restores a kept draft on mount', () => {
    const draft: InquiryFieldsInput = { ...FILLED, origin: 'kmong' };
    expect(mounted(draft).values).toEqual(draft);
    expect(mounted(null).values).toEqual({ name: '', contact: '', message: '', origin: '' });
  });

  it('records the first keystroke time once', () => {
    const state: InquiryFormState = run(
      mounted(),
      { type: 'text-field-edited', field: 'name', value: '김', now: 500 },
      { type: 'text-field-edited', field: 'name', value: '김민', now: 900 },
    );
    expect(state.firstKeystrokeAt).toBe(500);
  });

  it('shows every field error on a press with empty fields and focuses the first', () => {
    const state: InquiryFormState = run(mounted(), { type: 'send-pressed', freshMark: MARK_A });
    expect(state.phase).toBe('editing');
    expect(state.fieldErrors).toEqual({ name: 'required', contact: 'required', message: 'required' });
    expect(state.focusRequest).toMatchObject({ target: 'field', field: 'name' });
    expect(state.send).toBeNull();
  });

  it('focuses the first field in error in form order', () => {
    const state: InquiryFormState = run(typed({ name: '김민수', contact: 'kim@example.com', message: '짧음' }), {
      type: 'send-pressed',
      freshMark: MARK_A,
    });
    expect(state.fieldErrors).toEqual({ message: 'too-short' });
    expect(state.focusRequest).toMatchObject({ target: 'field', field: 'message' });
  });

  it('gives a new focus request id on each failed press', () => {
    const first: InquiryFormState = run(mounted(), { type: 'send-pressed', freshMark: MARK_A });
    const second: InquiryFormState = run(first, { type: 'send-pressed', freshMark: MARK_A });
    expect(second.focusRequest?.id).not.toBe(first.focusRequest?.id);
  });

  it('clears only the edited field error', () => {
    const checked: InquiryFormState = run(mounted(), { type: 'send-pressed', freshMark: MARK_A });
    const state: InquiryFormState = run(checked, { type: 'text-field-edited', field: 'name', value: '김', now: 2 });
    expect(state.fieldErrors).toEqual({ contact: 'required', message: 'required' });
  });

  it('on a platform choice clears a required contact error, keeps a wrong-shape one, and announces the notice', () => {
    const required: InquiryFormState = run(mounted(), { type: 'send-pressed', freshMark: MARK_A });
    const chosen: InquiryFormState = run(required, { type: 'origin-chosen', origin: 'wishket', now: 3 });
    expect(chosen.fieldErrors.contact).toBeUndefined();
    expect(chosen.announcement).toEqual({ kind: 'platform-notice', origin: 'wishket' });

    const wrongShape: InquiryFormState = run(typed({ ...FILLED, contact: 'abc' }), { type: 'send-pressed', freshMark: MARK_A });
    expect(wrongShape.fieldErrors.contact).toBe('wrong-shape');
    expect(run(wrongShape, { type: 'origin-chosen', origin: 'kmong', now: 3 }).fieldErrors.contact).toBe('wrong-shape');
  });

  it('keeps the typed contact and stops the notice announcement when the platform choice is reverted', () => {
    const state: InquiryFormState = run(
      typed({ contact: 'kim@example.com' }),
      { type: 'origin-chosen', origin: 'kmong', now: 2 },
      { type: 'origin-chosen', origin: 'acquaintance', now: 3 },
    );
    expect(state.values.contact).toBe('kim@example.com');
    expect(state.announcement).toBeNull();
  });

  it('sends a platform inquiry without a contact', () => {
    const state: InquiryFormState = run(
      typed({ name: '김민수', message: '앱 만들고 싶어요' }),
      { type: 'origin-chosen', origin: 'wishket', now: 2 },
      { type: 'send-pressed', freshMark: MARK_A },
    );
    expect(state.phase).toBe('sending');
    expect(state.send?.body).toEqual({
      name: '김민수',
      contact: '',
      message: '앱 만들고 싶어요',
      origin: 'wishket',
      mark: MARK_A,
      website: '',
    });
  });

  it('announces the counter once when the message passes 1,800 characters and clears it below', () => {
    const over: InquiryFormState = run(mounted(), { type: 'text-field-edited', field: 'message', value: 'a'.repeat(1801), now: 1 });
    expect(over.announcement).toEqual({ kind: 'counter', count: 1801 });
    const further: InquiryFormState = run(over, { type: 'text-field-edited', field: 'message', value: 'a'.repeat(1802), now: 2 });
    expect(further.announcement).toBe(over.announcement);
    const below: InquiryFormState = run(further, { type: 'text-field-edited', field: 'message', value: 'a'.repeat(1800), now: 3 });
    expect(below.announcement).toBeNull();
    expect(isInquiryMessageCounterShown('a'.repeat(1800))).toBe(false);
    expect(isInquiryMessageCounterShown('a'.repeat(1801))).toBe(true);
  });

  it('moves to sending with the normalised inquiry, the mark, the hidden field and the first keystroke time', () => {
    const state: InquiryFormState = run(
      typed({ name: ' 김민수 ', contact: 'KIM@Example.com', message: '앱 만들고 싶어요' }, 700),
      { type: 'website-edited', value: 'bot', now: 800 },
      { type: 'send-pressed', freshMark: MARK_A },
    );
    expect(state.phase).toBe('sending');
    expect(state.send).toMatchObject({ id: 1, firstKeystrokeAt: 700 });
    expect(state.send?.body).toMatchObject({ name: '김민수', mark: MARK_A, website: 'bot' });
    expect(inquirySendButtonLabelKey(state.phase)).toBe('sending');
  });

  it('ignores presses and edits while sending', () => {
    const state: InquiryFormState = sending();
    expect(run(state, { type: 'send-pressed', freshMark: MARK_B })).toBe(state);
    expect(run(state, { type: 'text-field-edited', field: 'name', value: 'x', now: 5 })).toBe(state);
  });

  it('shows the slow line only for the current send', () => {
    const state: InquiryFormState = sending();
    expect(run(state, { type: 'slow-line-due', sendId: 99 }).slow).toBe(false);
    expect(run(state, { type: 'slow-line-due', sendId: 1 }).slow).toBe(true);
  });

  it('moves to sent with the recap and focuses the sent heading', () => {
    const state: InquiryFormState = run(
      sending(),
      { type: 'slow-line-due', sendId: 1 },
      { type: 'send-finished', sendId: 1, result: { kind: 'sent' } },
    );
    expect(state.phase).toBe('sent');
    expect(state.slow).toBe(false);
    expect(state.sentInquiry).toEqual({
      name: '김민수',
      contact: 'kim@example.com',
      contactKind: 'email',
      message: '앱 만들고 싶어요',
      origin: '',
    });
    expect(state.focusRequest).toMatchObject({ target: 'sent-heading' });
    expect(run(state, { type: 'text-field-edited', field: 'name', value: 'x', now: 9 })).toBe(state);
  });

  it('moves to failed with the retry label and keeps the mark for a retry of the same form', () => {
    const failed: InquiryFormState = run(sending(), { type: 'send-finished', sendId: 1, result: { kind: 'failed' } });
    expect(failed.phase).toBe('failed');
    expect(failed.focusRequest).toMatchObject({ target: 'send-button' });
    expect(inquirySendButtonLabelKey(failed.phase)).toBe('retry');
    const retried: InquiryFormState = run(failed, { type: 'send-pressed', freshMark: MARK_B });
    expect(retried.send).toMatchObject({ id: 2 });
    expect(retried.send?.body.mark).toBe(MARK_A);
  });

  it('takes a new mark when a field is edited after a send', () => {
    const state: InquiryFormState = run(
      sending(),
      { type: 'send-finished', sendId: 1, result: { kind: 'failed' } },
      { type: 'text-field-edited', field: 'message', value: '앱을 만들고 싶어요', now: 10 },
      { type: 'send-pressed', freshMark: MARK_B },
    );
    expect(state.send?.body.mark).toBe(MARK_B);
  });

  it('moves to refused on too many sends, with the plain send label', () => {
    const state: InquiryFormState = run(sending(), { type: 'send-finished', sendId: 1, result: { kind: 'refused' } });
    expect(state.phase).toBe('refused');
    expect(inquirySendButtonLabelKey(state.phase)).toBe('send');
  });

  it('shows the server field errors and focuses the first one', () => {
    const state: InquiryFormState = run(sending(), {
      type: 'send-finished',
      sendId: 1,
      result: { kind: 'invalid', fieldErrors: { contact: 'wrong-shape', message: 'too-long' } },
    });
    expect(state.phase).toBe('editing');
    expect(state.fieldErrors).toEqual({ contact: 'wrong-shape', message: 'too-long' });
    expect(state.focusRequest).toMatchObject({ target: 'field', field: 'contact' });
  });

  it('ignores a finish for another send', () => {
    const state: InquiryFormState = sending();
    expect(run(state, { type: 'send-finished', sendId: 7, result: { kind: 'sent' } })).toBe(state);
  });
});
