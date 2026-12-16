import { classNames } from '@/components/class-names';
import { DrawnFrame } from '@/components/drawn/drawn-frame';
import { DrawnIcon } from '@/components/drawn/drawn-icon';
import { DrawnWindow } from '@/components/drawn/drawn-window';

const sellerMallTexts = {
  ariaLabel: '예시 화면: 여러 판매자가 입점한 쇼핑몰',
  windowTitle: '쇼핑몰',
  cartLine: '판매자 2곳의 상품 2개를 함께 주문',
} as const;

type ProductShape = 'mug' | 'bottle' | 'bag';

type MallProduct = {
  name: string;
  seller: string;
  shape: ProductShape;
  /** Put in the cart: a checked box and a `brand-200` outline. */
  inCart: boolean;
};

const products: readonly MallProduct[] = [
  { name: '머그컵', seller: '판매자 가', shape: 'mug', inCart: true },
  { name: '물병', seller: '판매자 나', shape: 'bottle', inCart: true },
  { name: '가방', seller: '판매자 다', shape: 'bag', inCart: false },
];

/** A plain product silhouette in `brand-200` on the picture tile; no photo. */
function ProductSilhouette({ shape }: { shape: ProductShape }) {
  if (shape === 'mug') {
    return (
      <span className="flex items-center">
        <span className="h-10 w-9 rounded-sm bg-brand-200" />
        <span className="h-5 w-3 rounded-sm border-4 border-l-0 border-brand-200" />
      </span>
    );
  }
  if (shape === 'bottle') {
    return (
      <span className="flex flex-col items-center">
        <span className="h-2 w-3 rounded-sm bg-brand-200" />
        <span className="h-11 w-7 rounded-sm bg-brand-200" />
      </span>
    );
  }
  return (
    <span className="flex flex-col items-center">
      <span className="h-4 w-6 rounded-sm border-4 border-b-0 border-brand-200" />
      <span className="h-10 w-11 rounded-sm bg-brand-200" />
    </span>
  );
}

/** A drawn checkbox in the corner of a product picture: filled `brand` with a check when the product is in the cart. */
function CartCheckbox({ checked }: { checked: boolean }) {
  return (
    <span
      className={classNames(
        'absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-sm',
        checked ? 'bg-brand text-on-brand' : 'border-1.5 border-drawn-off bg-ground',
      )}
    >
      {checked ? <DrawnIcon name="check" className="h-3.5 w-3.5" /> : null}
    </span>
  );
}

/** One product: picture tile, its name, then the seller it comes from in a quieter tone. */
function ProductCard({ product }: { product: MallProduct }) {
  return (
    <li className="min-w-0 flex-1">
      <div
        className={classNames(
          'relative flex h-21 items-center justify-center rounded-sm border bg-ground-pale',
          product.inCart ? 'border-brand-200' : 'border-transparent',
        )}
      >
        <ProductSilhouette shape={product.shape} />
        <CartCheckbox checked={product.inCart} />
      </div>
      <p className="mt-2 whitespace-nowrap text-drawn-sm font-semibold text-ink">{product.name}</p>
      <p className="whitespace-nowrap text-drawn-xs text-muted">{product.seller}</p>
    </li>
  );
}

/** Drawn marketplace: three products from three sellers, two of them in the cart, and the cart line ordering those two together. */
export function SellerMallWindow() {
  return (
    <DrawnFrame label={sellerMallTexts.ariaLabel}>
      <DrawnWindow title={sellerMallTexts.windowTitle} className="h-75">
        <div className="flex items-center gap-3 px-4 pt-4">
          <span className="flex h-9 flex-1 items-center rounded-sm border border-rule-strong px-2.5 text-field-placeholder">
            <DrawnIcon name="search" className="h-4 w-4 shrink-0" />
          </span>
          <DrawnIcon name="bag" className="h-5.5 w-5.5 shrink-0 text-brand" />
        </div>
        <ul className="flex gap-2.5 px-4 pt-3">
          {products.map((product) => (
            <ProductCard key={product.name} product={product} />
          ))}
        </ul>
        <div className="mx-4 mt-3 flex h-11 items-center gap-2 rounded-sm bg-brand-50 px-3 text-drawn-sm font-semibold text-ink">
          <DrawnIcon name="bag" className="h-4 w-4 shrink-0 text-brand" />
          <span className="min-w-0 whitespace-nowrap">{sellerMallTexts.cartLine}</span>
        </div>
      </DrawnWindow>
    </DrawnFrame>
  );
}
