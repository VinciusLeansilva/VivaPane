import React, { useCallback, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  Calendar,
  Clock,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Store,
  Trash2,
  Truck,
  User,
  X,
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useCartStore } from '../../store/useCartStore';
import { useSiteStore } from '../../store/useSiteStore';
import { useCart } from '../../hooks/useCart';
import { useDialog } from '../../hooks/useDialog';
import { CustomerOrderForm } from '../../types';
import { getClosedDayMessage, toLocalISODate, validateSchedule } from '../../utils/schedule';
import { buildWhatsAppOrderUrl, formatCurrencyBRL } from '../../utils/whatsapp';

interface OrderError {
  field: keyof CustomerOrderForm;
  message: string;
}

export const OrderDrawer: React.FC = () => {
  const { pathname } = useLocation();
  const { lines: items, unavailable, totalCount, subtotal } = useCart();
  const isDrawerOpen = useCartStore((s) => s.isDrawerOpen);
  const closeDrawer = useCartStore((s) => s.closeDrawer);
  const incrementItem = useCartStore((s) => s.incrementItem);
  const decrementItem = useCartStore((s) => s.decrementItem);
  const removeItem = useCartStore((s) => s.removeItem);
  const clearCart = useCartStore((s) => s.clearCart);
  const customer = useCartStore((s) => s.customer);
  const updateCustomer = useCartStore((s) => s.updateCustomer);
  const business = useSiteStore((s) => s.business);

  const [validationError, setValidationError] = useState<OrderError | null>(null);
  const panelRef = useRef<HTMLElement | null>(null);

  const handleClose = useCallback(() => {
    setValidationError(null);
    closeDrawer();
  }, [closeDrawer]);
  useDialog(isDrawerOpen, handleClose, panelRef);

  const closedDayMessage = getClosedDayMessage(business.hoursList, customer.desiredDate);

  const findOrderError = (): OrderError | null => {
    if (customer.fulfillment === 'entrega' && !customer.addressNote.trim()) {
      return {
        field: 'addressNote',
        message: 'Informe sua rua e bairro em Araquari/Itinga para consultarmos a entrega.',
      };
    }
    if (customer.customerName.trim().length < 2) {
      return {
        field: 'customerName',
        message: 'Por favor, informe seu nome para identificarmos seu pedido.',
      };
    }
    return validateSchedule(business.hoursList, customer.desiredDate, customer.desiredTime);
  };

  /** Liga o campo à mensagem de erro para leitores de tela. */
  const errorProps = (field: OrderError['field']) =>
    validationError?.field === field
      ? { 'aria-invalid': true, 'aria-describedby': 'order-error' }
      : {};

  const handleFinalizeOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const error = findOrderError();
    setValidationError(error);
    if (error) {
      document.getElementById(`order-${error.field}`)?.focus();
      return;
    }

    const whatsappUrl = buildWhatsAppOrderUrl(items, customer, subtotal);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 z-50 bg-ink/60 backdrop-blur-xs"
          />

          {/* Painel Lateral */}
          <motion.aside
            key="drawer-panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="order-drawer-title"
            tabIndex={-1}
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md sm:max-w-lg bg-cream flex flex-col shadow-2xl border-l border-wheat/25 focus:outline-none"
          >
            {/* Header do Drawer */}
            <div className="px-5 py-4 bg-coffee text-cream flex items-center justify-between border-b border-wheat/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-wheat/20 border border-wheat/40 flex items-center justify-center">
                  <ShoppingBag className="w-5 h-5 text-wheat" />
                </div>
                <div>
                  <h2 id="order-drawer-title" className="font-display font-bold text-lg leading-tight">
                    Seu Pedido Viva Pane
                  </h2>
                  <p className="text-xs text-wheat-light">
                    {totalCount === 0
                      ? 'Monte seu pedido e envie pronto no WhatsApp'
                      : `${totalCount} ${totalCount === 1 ? 'item selecionado' : 'itens selecionados'} • ${business.shortLocationBadge}`}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleClose}
                aria-label="Fechar carrinho"
                className="p-2 rounded-xl text-cream/80 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Corpo rolável */}
            <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
              {unavailable.length > 0 && (
                <div
                  role="status"
                  className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-medium"
                >
                  <p>
                    Fora do cardápio no momento e não incluído no pedido:{' '}
                    {unavailable.map((item) => item.name).join(', ')}.
                  </p>
                  <button
                    type="button"
                    onClick={() => unavailable.forEach((item) => removeItem(item.id))}
                    className="mt-1.5 font-bold underline"
                  >
                    Entendi, remover da cesta
                  </button>
                </div>
              )}

              {items.length === 0 ? (
                <div className="text-center py-12 px-4 bg-white rounded-3xl border border-wheat/25 shadow-artisan">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-cream-warm flex items-center justify-center text-terracotta">
                    <ShoppingBag className="w-8 h-8" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-coffee mb-2">
                    Sua cesta ainda está vazia
                  </h3>
                  <p className="text-sm text-ink-muted max-w-xs mx-auto mb-6">
                    Adicione pães fresquinhos, doces da vitrine ou conheça nossos Kits de Café e Bolos sob encomenda!
                  </p>

                  <div className="flex flex-col sm:flex-row gap-2.5 justify-center">
                    <button
                      type="button"
                      onClick={handleClose}
                      className="px-4 py-2.5 rounded-xl bg-cream-warm text-coffee font-semibold text-sm hover:bg-wheat/30 transition-colors"
                    >
                      Explorar Cardápio
                    </button>
                    {pathname !== '/encomendas' && (
                      <Link
                        to="/encomendas"
                        onClick={handleClose}
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-terracotta text-white font-semibold text-sm hover:bg-terracotta-hover transition-colors"
                      >
                        <Sparkles className="w-4 h-4" />
                        Ver Kits & Encomendas
                      </Link>
                    )}
                  </div>
                </div>
              ) : (
                <>
                  {/* Lista de Itens */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                        Itens Escolhidos ({totalCount})
                      </span>
                      <button
                        type="button"
                        onClick={clearCart}
                        className="text-xs font-semibold text-terracotta hover:underline inline-flex items-center gap-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Limpar cesta
                      </button>
                    </div>

                    <div className="space-y-3">
                      {items.map((item) => (
                        <div
                          key={item.id}
                          className="bg-white p-3 rounded-2xl border border-wheat/25 shadow-xs flex gap-3 items-center"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-16 h-16 rounded-xl object-cover shrink-0 bg-cream-warm"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <h4 className="font-semibold text-sm text-coffee leading-snug line-clamp-2">
                                {item.name}
                              </h4>
                              <button
                                type="button"
                                onClick={() => removeItem(item.id)}
                                aria-label={`Remover ${item.name}`}
                                className="text-ink-muted hover:text-terracotta p-1 shrink-0"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>

                            {item.unitLabel && (
                              <span className="block text-[11px] text-ink-muted">
                                {item.unitLabel}
                              </span>
                            )}

                            <div className="flex items-center justify-between mt-2">
                              <span className="font-bold text-sm text-terracotta">
                                {formatCurrencyBRL(item.price * item.quantity)}
                              </span>

                              <div className="inline-flex items-center gap-2 bg-cream rounded-xl px-2 py-1 border border-wheat/30">
                                <button
                                  type="button"
                                  onClick={() => decrementItem(item.id)}
                                  aria-label={`Diminuir quantidade de ${item.name}`}
                                  className="w-6 h-6 rounded-lg bg-white text-coffee flex items-center justify-center hover:bg-wheat/25 transition-colors"
                                >
                                  <Minus className="w-3.5 h-3.5" />
                                </button>
                                <span
                                  aria-live="polite"
                                  className="text-xs font-bold min-w-[18px] text-center text-coffee">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => incrementItem(item.id)}
                                  aria-label={`Aumentar quantidade de ${item.name}`}
                                  className="w-6 h-6 rounded-lg bg-coffee text-cream flex items-center justify-center hover:bg-coffee-light transition-colors"
                                >
                                  <Plus className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Formulário de Retirada / Entrega e Dados */}
                  <form id="order-drawer-form" onSubmit={handleFinalizeOrder} noValidate className="space-y-4">
                    <div className="bg-white p-4 rounded-2xl border border-wheat/25 space-y-4">
                      <h3
                        id="order-fulfillment-title"
                        className="font-display font-bold text-base text-coffee flex items-center gap-2"
                      >
                        <MapPin className="w-4 h-4 text-terracotta" />
                        Como prefere receber?
                      </h3>

                      <div
                        role="radiogroup"
                        aria-labelledby="order-fulfillment-title"
                        className="grid grid-cols-1 gap-2.5"
                      >
                        <label
                          className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                            customer.fulfillment === 'retirada'
                              ? 'border-terracotta bg-terracotta-light/45 ring-1 ring-terracotta'
                              : 'border-wheat/30 hover:border-wheat'
                          }`}
                        >
                          <input
                            type="radio"
                            name="fulfillment"
                            checked={customer.fulfillment === 'retirada'}
                            onChange={() => updateCustomer({ fulfillment: 'retirada' })}
                            className="mt-1 accent-[#B85D3B]"
                          />
                          <div className="flex-1">
                            <span className="font-bold text-sm text-coffee flex items-center gap-1.5">
                              <Store className="w-4 h-4 text-terracotta" />
                              Retirada no Balcão ({business.neighborhood})
                            </span>
                            <span className="block text-xs text-ink-muted mt-0.5">
                              {business.streetAddress} • Sem taxa e sem fila.
                            </span>
                          </div>
                        </label>

                        <label
                          className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                            customer.fulfillment === 'entrega'
                              ? 'border-terracotta bg-terracotta-light/45 ring-1 ring-terracotta'
                              : 'border-wheat/30 hover:border-wheat'
                          }`}
                        >
                          <input
                            type="radio"
                            name="fulfillment"
                            checked={customer.fulfillment === 'entrega'}
                            onChange={() => updateCustomer({ fulfillment: 'entrega' })}
                            className="mt-1 accent-[#B85D3B]"
                          />
                          <div className="flex-1">
                            <span className="font-bold text-sm text-coffee flex items-center gap-1.5">
                              <Truck className="w-4 h-4 text-terracotta" />
                              Consultar Entrega em Araquari / Itinga
                            </span>
                            <span className="block text-xs text-ink-muted mt-0.5">
                              Confirmamos disponibilidade e taxa no WhatsApp.
                            </span>
                          </div>
                        </label>
                      </div>

                      {customer.fulfillment === 'entrega' && (
                        <div>
                          <label htmlFor="order-addressNote" className="block text-xs font-bold text-coffee mb-1">
                            Rua, número e ponto de referência *
                          </label>
                          <input
                            type="text"
                            id="order-addressNote"
                            autoComplete="street-address"
                            required
                            {...errorProps('addressNote')}
                            value={customer.addressNote}
                            onChange={(e) => updateCustomer({ addressNote: e.target.value })}
                            placeholder="Ex.: Rua das Palmeiras, 120 - Itinga"
                            className="w-full px-3.5 py-2.5 rounded-xl border border-wheat-dark bg-cream/60 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta"
                          />
                        </div>
                      )}

                      {/* Nome */}
                      <div>
                        <label htmlFor="order-customerName" className="block text-xs font-bold text-coffee mb-1">
                          Seu Nome *
                        </label>
                        <div className="relative">
                          <User className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            type="text"
                            id="order-customerName"
                            autoComplete="name"
                            required
                            {...errorProps('customerName')}
                            value={customer.customerName}
                            onChange={(e) => updateCustomer({ customerName: e.target.value })}
                            placeholder="Como podemos te chamar?"
                            className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-wheat-dark bg-cream/60 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta"
                          />
                        </div>
                      </div>

                      {/* Data e Horário */}
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label htmlFor="order-desiredDate" className="block text-xs font-bold text-coffee mb-1">
                            Data desejada *
                          </label>
                          <div className="relative">
                            <Calendar className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                            <input
                              type="date"
                              id="order-desiredDate"
                              min={toLocalISODate(new Date())}
                              required
                              {...errorProps('desiredDate')}
                              value={customer.desiredDate}
                              onChange={(e) => updateCustomer({ desiredDate: e.target.value })}
                              className="w-full pl-9 pr-2.5 py-2.5 rounded-xl border border-wheat-dark bg-cream/60 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-terracotta"
                            />
                          </div>
                        </div>

                        <div>
                          <label htmlFor="order-desiredTime" className="block text-xs font-bold text-coffee mb-1">
                            Horário desejado *
                          </label>
                          <div className="relative">
                            <Clock className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                            <input
                              type="time"
                              id="order-desiredTime"
                              required
                              {...errorProps('desiredTime')}
                              value={customer.desiredTime}
                              onChange={(e) => updateCustomer({ desiredTime: e.target.value })}
                              className="w-full pl-9 pr-2.5 py-2.5 rounded-xl border border-wheat-dark bg-cream/60 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-terracotta"
                            />
                          </div>
                        </div>
                      </div>

                      {closedDayMessage && (
                        <div
                          role="status"
                          className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-medium"
                        >
                          {closedDayMessage}
                        </div>
                      )}
                      <div>
                        <label htmlFor="order-notes" className="block text-xs font-bold text-coffee mb-1">
                          Observações (Sabores de bolo, escrita, preferências)
                        </label>
                        <textarea
                          rows={2}
                          id="order-notes"
                          value={customer.notes}
                          onChange={(e) => updateCustomer({ notes: e.target.value })}
                          placeholder="Ex.: Bolo sabor Morango com Ninho, salgados 100% fritos..."
                          className="w-full px-3.5 py-2 rounded-xl border border-wheat-dark bg-cream/60 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta resize-none"
                        />
                      </div>
                    </div>

                    {validationError && (
                      <div
                        id="order-error"
                        role="alert"
                        className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs font-medium flex items-start gap-2"
                      >
                        <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                        <span>{validationError.message}</span>
                      </div>
                    )}
                  </form>
                </>
              )}
            </div>

            {/* Rodapé fixo com Total e CTA WhatsApp */}
            {items.length > 0 && (
              <div className="p-4 sm:p-5 bg-white border-t border-wheat/30 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs text-ink-muted block">Total estimado dos itens</span>
                    <span className="font-display font-bold text-2xl text-coffee">
                      {formatCurrencyBRL(subtotal)}
                    </span>
                  </div>
                  <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-cream-warm text-coffee">
                    Pagamento na confirmação
                  </span>
                </div>

                <button
                  type="submit"
                  form="order-drawer-form"
                  className="w-full py-3.5 px-5 rounded-2xl bg-[#0F7A3B] hover:bg-[#0C6431] text-white font-extrabold text-sm sm:text-base shadow-lg flex items-center justify-center gap-2.5 transition-all active:scale-[0.99]"
                >
                  <MessageCircle className="w-5 h-5 fill-white/20" />
                  Finalizar Pedido no WhatsApp
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
