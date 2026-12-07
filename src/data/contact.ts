import type { ContactInfo } from '../types';

// ⚠️ Dados exibidos no site (seção Contato, rodapé e botão flutuante do WhatsApp).
// Troque pelos dados REAIS da oficina antes de publicar.
export const contactInfo: ContactInfo = {
  phone: '(11) 3456-7890',
  whatsapp: '(11) 98765-4321',
  address: 'Rua das Flores, 123 — Jardim Paulista, São Paulo/SP',
  hours: 'Segunda a Sexta: 9h às 18h | Sábado: 9h às 13h'
};

const WHATSAPP_DEFAULT_MESSAGE =
  'Olá! Vi o site da Linha & Ponto e gostaria de fazer um orçamento.';

/** Link do WhatsApp gerado a partir de contactInfo.whatsapp (um único lugar pra trocar o número). */
export const whatsappLink = (message: string = WHATSAPP_DEFAULT_MESSAGE): string => {
  const digits = contactInfo.whatsapp.replace(/\D/g, '');
  const number = digits.startsWith('55') ? digits : `55${digits}`;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
};
