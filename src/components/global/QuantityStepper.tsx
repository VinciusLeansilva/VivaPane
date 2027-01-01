import React, { useRef } from 'react';
import { Minus, Plus } from 'lucide-react';
import { useCartStore } from '../../store/useCartStore';

interface QuantityStepperProps {
  id: string;
  name: string;
  quantity: number;
}

const BUTTON_CLASS =
  'w-10 h-10 rounded-full flex items-center justify-center transition active:scale-90';

/** Começa como um botão "+" e vira um contador quando o item entra no pedido. */
export const QuantityStepper: React.FC<QuantityStepperProps> = ({ id, name, quantity }) => {
  const addItem = useCartStore((s) => s.addItem);
  const incrementItem = useCartStore((s) => s.incrementItem);
  const decrementItem = useCartStore((s) => s.decrementItem);
  const plusRef = useRef<HTMLButtonElement>(null);
  const isInCart = quantity > 0;

  const handleDecrement = () => {
    // O botão "−" some ao chegar a zero; sem isto o foco do teclado se perderia
    if (quantity === 1) plusRef.current?.focus();
    decrementItem(id);
  };

  return (
    <div
      className={`inline-flex items-center rounded-full ${isInCart ? 'bg-cream-warm' : ''}`}
    >
      {isInCart && (
        <>
          <button
            type="button"
            onClick={handleDecrement}
            aria-label={`Diminuir quantidade de ${name}`}
            className={`${BUTTON_CLASS} text-coffee hover:bg-wheat/30`}
          >
            <Minus className="w-4 h-4" />
          </button>
          <span
            aria-live="polite"
            className="min-w-[1.5rem] text-center text-sm font-extrabold text-coffee tabular-nums"
          >
            {quantity}
          </span>
        </>
      )}
      <button
        ref={plusRef}
        type="button"
        onClick={() => (isInCart ? incrementItem(id) : addItem({ id, name }))}
        aria-label={isInCart ? `Aumentar quantidade de ${name}` : `Adicionar ${name} ao pedido`}
        className={`${BUTTON_CLASS} bg-terracotta hover:bg-terracotta-hover text-white shadow-sm`}
      >
        <Plus className="w-5 h-5" />
      </button>
    </div>
  );
};
