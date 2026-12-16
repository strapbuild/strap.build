import { type ReactNode } from 'react';
import { FormField, type FormFieldControlProps } from '@/components/form/form-field';
import { HiddenField } from '@/components/form/hidden-field';
import { PlatformNotice } from '@/components/form/platform-notice';
import { Select } from '@/components/form/select';
import { TextArea } from '@/components/form/text-area';
import { TextInput } from '@/components/form/text-input';
import {
  inquiryFieldErrorMessages,
  inquiryFormContent,
  inquiryMessageCounter,
  type InquiryOriginOption,
  inquiryOriginOptions,
  inquiryPlatformNotices,
} from '@/content/inquiry-form';
import { type InquiryFormState, isInquiryMessageCounterShown, isPlatformOrigin } from '@/lib/inquiry-form/inquiry-form-state';
import { countInquiryCharacters, type InquiryFieldErrors } from '@/lib/inquiry-form/validate-inquiry';
import { type InquiryFormHandlers, type InquiryFormRefs } from './use-inquiry-form';

export const INQUIRY_FIELD_IDS = {
  name: 'inquiry-name',
  contact: 'inquiry-contact',
  message: 'inquiry-message',
  origin: 'inquiry-origin',
  website: 'inquiry-website',
} as const;

type FieldErrorTexts = { name?: string; contact?: string; message?: string };

/** The message under each field in error; the over-limit text takes the message's current count. */
function fieldErrorTexts(fieldErrors: InquiryFieldErrors, message: string): FieldErrorTexts {
  const { name, contact, message: messageError } = fieldErrors;
  return {
    name: name === undefined ? undefined : inquiryFieldErrorMessages.name[name],
    contact: contact === undefined ? undefined : inquiryFieldErrorMessages.contact[contact],
    message:
      messageError === undefined
        ? undefined
        : messageError === 'too-long'
          ? inquiryFieldErrorMessages.message['too-long'](countInquiryCharacters(message))
          : inquiryFieldErrorMessages.message[messageError],
  };
}

export type InquiryFormFieldsProps = {
  state: InquiryFormState;
  refs: InquiryFormRefs;
  handlers: InquiryFormHandlers;
};

/** The four visible fields and the hidden spam-trap field, in form order. */
export function InquiryFormFields({ state, refs, handlers }: InquiryFormFieldsProps) {
  const { values, website, fieldErrors } = state;
  const { fields } = inquiryFormContent;
  const errors: FieldErrorTexts = fieldErrorTexts(fieldErrors, values.message);
  const platform: boolean = isPlatformOrigin(values.origin);
  const counter: string | undefined = isInquiryMessageCounterShown(values.message)
    ? inquiryMessageCounter(countInquiryCharacters(values.message))
    : undefined;

  return (
    <>
      <FormField
        id={INQUIRY_FIELD_IDS.name}
        label={fields.name.label}
        help={[fields.name.help]}
        error={errors.name}
        required
        renderControl={(control: FormFieldControlProps): ReactNode => (
          <TextInput
            {...control}
            ref={refs.name}
            name="name"
            autoComplete="name"
            enterKeyHint="send"
            placeholder={fields.name.placeholder}
            value={values.name}
            onChange={handlers.onTextFieldChange('name')}
          />
        )}
      />
      <FormField
        id={INQUIRY_FIELD_IDS.contact}
        label={platform ? fields.contact.optionalLabel : fields.contact.label}
        help={[fields.contact.help]}
        error={errors.contact}
        required={!platform}
        renderControl={(control: FormFieldControlProps): ReactNode => (
          <TextInput
            {...control}
            ref={refs.contact}
            name="contact"
            autoComplete="email"
            enterKeyHint="send"
            placeholder={fields.contact.placeholder}
            value={values.contact}
            onChange={handlers.onTextFieldChange('contact')}
          />
        )}
      />
      <FormField
        id={INQUIRY_FIELD_IDS.message}
        label={fields.message.label}
        help={fields.message.helpLines}
        counter={counter}
        error={errors.message}
        required
        renderControl={(control: FormFieldControlProps): ReactNode => (
          <TextArea
            {...control}
            ref={refs.message}
            name="message"
            placeholder={fields.message.placeholder}
            value={values.message}
            onChange={handlers.onTextFieldChange('message')}
          />
        )}
      />
      <FormField
        id={INQUIRY_FIELD_IDS.origin}
        label={fields.origin.label}
        renderControl={(control: FormFieldControlProps): ReactNode => (
          <Select {...control} name="origin" value={values.origin} onChange={handlers.onOriginChange}>
            <option value="">{fields.origin.emptyOption}</option>
            {inquiryOriginOptions.map((option: InquiryOriginOption): ReactNode => (
              <option key={option.code} value={option.code}>
                {option.label}
              </option>
            ))}
          </Select>
        )}
      >
        {isPlatformOrigin(values.origin) ? <PlatformNotice>{inquiryPlatformNotices[values.origin]}</PlatformNotice> : null}
      </FormField>
      <HiddenField
        id={INQUIRY_FIELD_IDS.website}
        name="website"
        label={fields.website.label}
        value={website}
        onChange={handlers.onWebsiteChange}
      />
    </>
  );
}
