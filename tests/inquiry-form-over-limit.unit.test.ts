import { describe, expect, it } from 'vitest';
import {
  createInquiryFormState,
  type InquiryFormAction,
  inquiryFormReducer,
  type InquiryFormState,
} from '../src/lib/inquiry-form/inquiry-form-state';
import { type InquiryFieldsInput } from '../src/lib/inquiry-form/validate-inquiry';

const MARK = '0b6f1c1e-6a3e-4b8e-9b55-0d1f8f0a9c11';

function run(state: InquiryFormState, ...actions: InquiryFormAction[]): InquiryFormState {
  return actions.reduce(inquiryFormReducer, state);
}

function mounted(draft: InquiryFieldsInput | null = null): InquiryFormState {
  return run(createInquiryFormState(), { type: 'mounted', draft });
}

function editMessage(state: InquiryFormState, value: string): InquiryFormState {
  return run(state, { type: 'text-field-edited', field: 'message', value, now: 1 });
}

function messageOf(length: number): string {
  return '가'.repeat(length);
}

describe('message over the limit, while typing', () => {
  it('shows no error at 2,000 characters and the over-limit error at 2,001, without a press', () => {
    const atLimit: InquiryFormState = editMessage(mounted(), messageOf(2000));
    expect(atLimit.fieldErrors).toEqual({});
    const over: InquiryFormState = editMessage(atLimit, messageOf(2001));
    expect(over.fieldErrors).toEqual({ message: 'too-long' });
    expect(over.phase).toBe('editing');
    expect(over.send).toBeNull();
    expect(over.focusRequest).toBeNull();
  });

  it('announces the error once when it appears, not on each further character', () => {
    const over: InquiryFormState = editMessage(editMessage(mounted(), messageOf(2000)), messageOf(2001));
    expect(over.announcement).toEqual({ kind: 'message-over-limit', count: 2001 });
    const further: InquiryFormState = editMessage(over, messageOf(2002));
    expect(further.fieldErrors).toEqual({ message: 'too-long' });
    expect(further.announcement).toBe(over.announcement);
  });

  it('keeps a pasted text of 2,500 characters whole and shows the error with its count', () => {
    const pasted: InquiryFormState = editMessage(mounted(), messageOf(2500));
    expect(pasted.values.message).toBe(messageOf(2500));
    expect(pasted.fieldErrors).toEqual({ message: 'too-long' });
    expect(pasted.announcement).toEqual({ kind: 'message-over-limit', count: 2500 });
  });

  it('removes the error and its announcement at once when the text is back at 2,000', () => {
    const over: InquiryFormState = editMessage(mounted(), messageOf(2500));
    const back: InquiryFormState = editMessage(over, messageOf(2000));
    expect(back.fieldErrors).toEqual({});
    expect(back.announcement).toBeNull();
    expect(editMessage(back, messageOf(2001)).announcement).toEqual({ kind: 'message-over-limit', count: 2001 });
  });

  it('judges the limit the way a send does, so leading and trailing spaces do not count', () => {
    expect(editMessage(mounted(), `  ${messageOf(2000)}\n `).fieldErrors).toEqual({});
  });

  it('shows the error for a restored draft over the limit and announces it', () => {
    const draft: InquiryFieldsInput = { name: '김민수', contact: '', message: messageOf(2100), origin: '' };
    const state: InquiryFormState = mounted(draft);
    expect(state.values).toEqual(draft);
    expect(state.fieldErrors).toEqual({ message: 'too-long' });
    expect(state.announcement).toEqual({ kind: 'message-over-limit', count: 2100 });
  });

  it('shows no error for a restored draft within the limit', () => {
    const state: InquiryFormState = mounted({ name: '', contact: 'kim@example', message: '짧음', origin: '' });
    expect(state.fieldErrors).toEqual({});
    expect(state.announcement).toBeNull();
  });

  it('keeps the error when another field is edited', () => {
    const state: InquiryFormState = run(editMessage(mounted(), messageOf(2001)), {
      type: 'text-field-edited',
      field: 'name',
      value: '김',
      now: 2,
    });
    expect(state.fieldErrors).toEqual({ message: 'too-long' });
  });

  it('replaces a too-short error from a press with the over-limit error when the text grows past the limit', () => {
    const pressed: InquiryFormState = run(editMessage(mounted(), '짧음'), { type: 'send-pressed', freshMark: MARK });
    expect(pressed.fieldErrors.message).toBe('too-short');
    expect(editMessage(pressed, messageOf(2001)).fieldErrors.message).toBe('too-long');
  });
});

describe('errors that stay press-only', () => {
  it('shows no too-short, required or contact error while typing', () => {
    const state: InquiryFormState = run(
      mounted(),
      { type: 'text-field-edited', field: 'contact', value: 'kim@example', now: 1 },
      { type: 'text-field-edited', field: 'name', value: '', now: 2 },
      { type: 'text-field-edited', field: 'message', value: '짧음', now: 3 },
    );
    expect(state.fieldErrors).toEqual({});
  });

  it('sends nothing on a press while the text is over the limit and moves focus to the message', () => {
    const over: InquiryFormState = run(
      mounted(),
      { type: 'text-field-edited', field: 'name', value: '김민수', now: 1 },
      { type: 'text-field-edited', field: 'contact', value: 'kim@example.com', now: 2 },
      { type: 'text-field-edited', field: 'message', value: messageOf(2001), now: 3 },
    );
    const pressed: InquiryFormState = run(over, { type: 'send-pressed', freshMark: MARK });
    expect(pressed.phase).toBe('editing');
    expect(pressed.send).toBeNull();
    expect(pressed.fieldErrors).toEqual({ message: 'too-long' });
    expect(pressed.focusRequest).toMatchObject({ target: 'field', field: 'message' });
  });
});
