import { describe, expect, it } from 'vitest';
import { BUSINESS_CONFIG } from '../src/config/business';
import {
  CATEGORY_HIGHLIGHTS,
  ENCOMENDAS_FAQS,
  HERO_IMAGES,
  INSTAGRAM_POSTS,
  MENU_PRODUCTS,
  SPECIAL_KITS,
  TESTIMONIALS,
} from '../src/data/catalog';
import { resolveCart } from '../src/utils/cart';
import { getSafeMapsEmbedUrl } from '../src/utils/maps';
import { parsePriceBRL } from '../src/utils/price';
import { getNextOpenDate, getOpenStatus, toLocalISODate, validateSchedule } from '../src/utils/schedule';
import { parseSiteContent } from '../src/utils/siteContentValidation';
import { buildStructuredData } from '../src/utils/structuredData';
import { normalizeWhatsAppNumber } from '../src/utils/whatsapp';

const hours = BUSINESS_CONFIG.hoursList;

describe('parsePriceBRL', () => {
  it.each([
    ['12,90', 12.9],
    ['12.90', 12.9],
    ['1.290,00', 1290],
    ['1.290', 1290],
    ['R$ 10', 10],
    ['1290', 1290],
  ])('lê %s', (input, expected) => expect(parsePriceBRL(input)).toBe(expected));

  it.each(['', ' ', '-50', '0', 'abc', '1,2,3', '12.9.0'])('recusa "%s"', (input) =>
    expect(parsePriceBRL(input)).toBeNull()
  );
});

describe('agenda', () => {
  // 01/01/2027 é sexta-feira
  const fridayNight = new Date(2027, 0, 1, 22, 0);

  it('usa a data local à noite, sem virar o dia pelo UTC', () => {
    expect(toLocalISODate(fridayNight)).toBe('2027-01-01');
    expect(getNextOpenDate(hours, fridayNight)).toBe('2027-01-02');
  });

  it('pula o domingo', () => {
    expect(getNextOpenDate(hours, new Date(2027, 0, 2, 10, 0))).toBe('2027-01-04');
  });

  it.each([
    ['2026-12-31', '09:00', 'desiredDate'],
    ['2027-01-03', '09:00', 'desiredDate'],
    ['', '09:00', 'desiredDate'],
    ['2027-01-01', '21:00', 'desiredTime'],
    ['2027-01-02', '19:30', 'desiredTime'],
    ['2027-01-04', '05:00', 'desiredTime'],
    ['2027-01-04', '', 'desiredTime'],
  ])('recusa %s às %s', (date, time, field) =>
    expect(validateSchedule(hours, date, time, fridayNight)?.field).toBe(field)
  );

  it('aceita horário dentro do expediente', () => {
    expect(validateSchedule(hours, '2027-01-02', '19:00', fridayNight)).toBeNull();
  });

  it('entende intervalos de dias e pausa de almoço, e não bloqueia texto livre', () => {
    const custom = [
      { days: 'Segunda a Sexta', hours: '8h às 12h / 13h30 às 18h' },
      { days: 'Sábado', hours: 'Consultar nos Stories' },
    ];
    expect(validateSchedule(custom, '2027-01-06', '12:30', fridayNight)?.field).toBe('desiredTime');
    expect(validateSchedule(custom, '2027-01-06', '13:30', fridayNight)).toBeNull();
    expect(validateSchedule(custom, '2027-01-02', '23:00', fridayNight)).toBeNull();
  });
});

describe('resolveCart', () => {
  const [product] = MENU_PRODUCTS;
  const entry = { id: product.id, name: 'Nome antigo', quantity: 2 };

  it('usa preço e nome atuais do catálogo', () => {
    const cart = resolveCart([entry], [{ ...product, price: 7 }], []);
    expect(cart.subtotal).toBe(14);
    expect(cart.lines[0].name).toBe(product.name);
  });

  it('separa itens pausados ou excluídos', () => {
    const cart = resolveCart([entry], [{ ...product, active: false }], []);
    expect(cart.totalCount).toBe(0);
    expect(cart.unavailable).toEqual([entry]);
  });
});

describe('parseSiteContent', () => {
  it('aceita o conteúdo padrão completo', () => {
    const content = {
      business: BUSINESS_CONFIG,
      heroImages: HERO_IMAGES,
      categories: CATEGORY_HIGHLIGHTS,
      products: MENU_PRODUCTS,
      specialKits: SPECIAL_KITS,
      instagramPosts: INSTAGRAM_POSTS,
      testimonials: TESTIMONIALS,
      faqs: ENCOMENDAS_FAQS,
    };
    const { data, errors } = parseSiteContent(JSON.parse(JSON.stringify(content)));
    expect(errors).toEqual([]);
    expect(data).toEqual(content);
  });

  it.each([
    [[]],
    [{ foo: 1 }],
    [{ products: [null] }],
    [{ specialKits: [{ id: 'x' }] }],
    [{ business: { hoursList: null } }],
    [{ business: { instagramUrl: 'javascript:alert(1)' } }],
  ])('recusa %j', (raw) => expect(parseSiteContent(raw).errors).not.toEqual([]));
});

describe('links', () => {
  it('normaliza o WhatsApp', () => {
    expect(normalizeWhatsAppNumber('(47) 99224-2606')).toBe('5547992242606');
    expect(normalizeWhatsAppNumber('123')).toBeNull();
  });

  it('só incorpora mapas do Google', () => {
    expect(getSafeMapsEmbedUrl('javascript:alert(1)')).toBe(BUSINESS_CONFIG.googleMapsEmbedUrl);
    expect(getSafeMapsEmbedUrl('https://maps.google.com/maps?q=x')).toBe(
      'https://maps.google.com/maps?q=x'
    );
  });
});

describe('SEO', () => {
  it('publica telefone e horários iguais aos do site', () => {
    const data = JSON.parse(buildStructuredData(BUSINESS_CONFIG));
    expect(data.telephone).toBe('+5547992242606');
    expect(data.openingHoursSpecification).toHaveLength(6);
    expect(data.openingHoursSpecification).toContainEqual({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'Saturday',
      opens: '06:00',
      closes: '19:00',
    });
  });

  it('não deixa um texto encerrar a tag script', () => {
    const json = buildStructuredData({ ...BUSINESS_CONFIG, name: '</script><b>' });
    expect(json).not.toContain('<');
    expect(JSON.parse(json).name).toBe('</script><b>');
  });
});

describe('getOpenStatus', () => {
  const at = (day: number, hour: number, minute = 0) =>
    getOpenStatus(BUSINESS_CONFIG.hoursList, new Date(2027, 0, day, hour, minute));

  // 1º de janeiro de 2027 é sexta-feira
  it('informa até quando está aberto', () => {
    expect(at(1, 6)).toEqual({ isOpen: true, detail: 'até 20:00' });
    expect(at(2, 18, 59)).toEqual({ isOpen: true, detail: 'até 19:00' });
  });

  it('informa a próxima abertura, pulando o domingo', () => {
    expect(at(1, 5, 59)).toEqual({ isOpen: false, detail: 'abre às 06:00' });
    expect(at(1, 20)).toEqual({ isOpen: false, detail: 'abre amanhã às 06:00' });
    expect(at(2, 19)).toEqual({ isOpen: false, detail: 'abre segunda às 06:00' });
    expect(at(3, 12)).toEqual({ isOpen: false, detail: 'abre amanhã às 06:00' });
  });

  it('não afirma nada quando o horário é texto livre', () => {
    expect(getOpenStatus([{ days: 'Todo dia', hours: 'consulte' }], new Date(2027, 0, 1))).toBeNull();
  });
});
