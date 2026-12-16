import type { ComponentType } from 'react';
import type { WorkListItemId } from '@/content/fields';
import { ClinicTimetableWindow } from './drawings/work/clinic-timetable-window';
import { CollectionRunsWindow } from './drawings/work/collection-runs-window';
import { DocumentAnswerWindow } from './drawings/work/document-answer-window';
import { EquipmentMonitorWindow } from './drawings/work/equipment-monitor-window';
import { ExpertQuotesWindow } from './drawings/work/expert-quotes-window';
import { KioskAndKitchenDrawing } from './drawings/work/kiosk-and-kitchen-drawing';
import { MembershipPhone } from './drawings/work/membership-phone';
import { ReceiptReadingDrawing } from './drawings/work/receipt-reading-drawing';
import { SellerMallWindow } from './drawings/work/seller-mall-window';
import { ShippingBoardWindow } from './drawings/work/shipping-board-window';
import { SlowServiceWindow } from './drawings/work/slow-service-window';
import { SubscriptionBillingWindow } from './drawings/work/subscription-billing-window';

/** The drawn example screen of each work list item, keyed by the item's id. */
export const workListDrawings: Readonly<Record<WorkListItemId, ComponentType>> = {
  'shipping-board': ShippingBoardWindow,
  'clinic-timetable': ClinicTimetableWindow,
  membership: MembershipPhone,
  'kiosk-and-kitchen': KioskAndKitchenDrawing,
  'seller-mall': SellerMallWindow,
  'expert-quotes': ExpertQuotesWindow,
  'subscription-billing': SubscriptionBillingWindow,
  'equipment-monitor': EquipmentMonitorWindow,
  'receipt-reading': ReceiptReadingDrawing,
  'document-answer': DocumentAnswerWindow,
  'collection-runs': CollectionRunsWindow,
  'slow-service': SlowServiceWindow,
};
