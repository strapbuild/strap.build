'use client';

import { FormMessage } from '@/components/form/form-message';
import { PrimaryButton } from '@/components/primary-button';
import { inquiryFieldErrorMessages, inquiryFormContent, inquiryMessageCounter, inquiryPlatformNotices } from '@/content/inquiry-form';
import {
  type InquiryFormAnnouncement,
  type InquiryFormPhase,
  inquirySendButtonLabelKey,
  isInquiryFieldsetDisabled,
} from '@/lib/inquiry-form/inquiry-form-state';
import { InquiryFormFields } from './inquiry-form-fields';
import { InquirySent } from './inquiry-sent';
import { type InquiryFormController, useInquiryForm } from './use-inquiry-form';

function announcementText(announcement: InquiryFormAnnouncement): string {
  if (announcement === null) return '';
  if (announcement.kind === 'platform-notice') return inquiryPlatformNotices[announcement.origin];
  if (announcement.kind === 'message-over-limit') return inquiryFieldErrorMessages.message['too-long'](announcement.count);
  return inquiryMessageCounter(announcement.count);
}

function formMessageText(phase: InquiryFormPhase): string | null {
  if (phase === 'failed') return inquiryFormContent.failed;
  if (phase === 'refused') return inquiryFormContent.refused;
  return null;
}

function InquiryFormBody({ state, refs, handlers }: InquiryFormController) {
  const sending: boolean = state.phase === 'sending';
  const message: string | null = formMessageText(state.phase);
  return (
    <form ref={refs.form} noValidate onSubmit={handlers.onSubmit}>
      <fieldset disabled={isInquiryFieldsetDisabled(state)} className="min-w-0">
        <InquiryFormFields state={state} refs={refs} handlers={handlers} />
      </fieldset>
      {message === null ? null : <FormMessage>{message}</FormMessage>}
      <PrimaryButton type="submit" variant="send" disabled={!state.mounted} aria-disabled={sending ? 'true' : undefined}>
        {inquiryFormContent.buttons[inquirySendButtonLabelKey(state.phase)]}
      </PrimaryButton>
      <p className="mt-3 text-small text-muted" aria-live="polite">
        {state.slow ? inquiryFormContent.slowLine : ''}
      </p>
    </form>
  );
}

/**
 * The inquiry form and its states. The static HTML holds the form at its editing height with its fields
 * and button disabled, so the page has its full height before the script runs; mounting enables it and
 * fills it from a stored draft.
 */
export function InquiryForm() {
  const controller: InquiryFormController = useInquiryForm();
  const { state, refs } = controller;
  return (
    <>
      <p className="sr-only" aria-live="polite">
        {announcementText(state.announcement)}
      </p>
      {state.phase === 'sent' && state.sentInquiry !== null ? (
        <InquirySent ref={refs.sentHeading} inquiry={state.sentInquiry} />
      ) : (
        <InquiryFormBody {...controller} />
      )}
    </>
  );
}
